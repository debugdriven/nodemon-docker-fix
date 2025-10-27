# Fix: Nodemon Not Working in Docker (One Flag Solution)

Code example from the Debug Driven video on fixing nodemon hot reload in Docker containers.

## The Problem

You've got nodemon running in your Docker container. Volumes are mounted. Everything looks right. You change a file... and nothing happens. No reload.

This happens because Docker volumes on macOS and Windows don't propagate filesystem events (inotify) into the container. Nodemon is watching for changes, but never receives the notifications.

## The Solution

Add the `-L` (or `--legacy-watch`) flag to switch nodemon from filesystem events to polling mode:

```json
{
  "scripts": {
    "dev": "nodemon -L index.js"
  }
}
```

## Repository Structure

```
.
├── problem-demo/              # Demonstrates nodemon NOT reloading (no -L flag)
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   └── index.js
├── solution-with-L-flag/      # Shows nodemon working with -L flag
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   └── index.js
└── README.md
```

## Quick Start

### Problem Demo (Nodemon NOT Reloading)

First, let's see the problem:

```bash
cd problem-demo
docker-compose up --build

# In another terminal, make a change to index.js
# Notice: nodemon does NOT reload
# The changes won't be reflected

# Stop with Ctrl+C
docker-compose down
```

### Solution Demo (With -L Flag)

Now let's see the fix:

```bash
cd solution-with-L-flag
docker-compose up --build

# In another terminal, make a change to index.js
# Watch: nodemon DOES reload!
# [nodemon] restarting due to changes...
# [nodemon] starting `node index.js`

# Test in browser: http://localhost:3000
# Make another change and refresh - it works!

# Stop with Ctrl+C
docker-compose down
```

## What You'll Learn

- Why filesystem events (inotify) don't work across Docker volumes on Mac/Windows
- How the `-L` flag switches nodemon to polling mode
- The trade-offs of polling vs filesystem events
- Setting up a proper development environment with docker-compose

## Key Files Explained

### Problem Demo (problem-demo/)

Shows the issue - nodemon watching but not reloading.

**package.json:**
```json
{
  "scripts": {
    "dev": "nodemon index.js"  // ❌ No -L flag
  }
}
```

**What happens:** Nodemon starts and watches files, but when you make changes, nothing happens. No reload.

### Solution Demo (solution-with-L-flag/)

Shows the fix - nodemon with the `-L` flag.

**package.json:**
```json
{
  "scripts": {
    "dev": "nodemon -L index.js"  // ✅ With -L flag
  }
}
```

**What happens:** Nodemon starts, watches files, and when you make changes, it automatically reloads!

### The Docker Setup (Both Demos)

**Dockerfile:**
```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "run", "dev"]
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app              # Mount your code
      - /app/node_modules   # Exclude node_modules
    command: npm run dev
```

The volume mounts your code for live editing. The `/app/node_modules` exclusion prevents the host from overwriting container-installed packages.

## Performance Considerations

**Polling Overhead:**
- The `-L` flag uses slightly more CPU (1-2% in development)
- Polls for changes every few hundred milliseconds
- Totally acceptable for development environments

**Alternatives:**
- Docker Compose v2.22+ has a `watch` feature for more efficient syncing
- Running Node.js directly on host (no Docker) for maximum dev speed
- Linux hosts: Filesystem events work natively, `-L` flag not needed

## When to Use This

✅ **Use this fix when:**
- Developing with Docker on macOS
- Developing with Docker on Windows
- Filesystem events aren't propagating to your container
- You need hot reload in a containerized dev environment

❌ **Don't need this fix when:**
- Running Node.js directly on host (not in Docker)
- Linux host with proper inotify support
- Production deployments (no need for nodemon in prod)

## Additional Resources

- [Nodemon Documentation](https://nodemon.io/)
- [Docker Volumes](https://docs.docker.com/storage/volumes/)
- [Docker Compose Watch](https://docs.docker.com/compose/file-watch/)
- [Linux inotify](https://man7.org/linux/man-pages/man7/inotify.7.html)

## Watch the Video

[Fix: Nodemon Not Working in Docker (One Flag Solution Explained)](https://youtu.be/z1t28pvekNU)

---

**Debug Driven** • Practical tech for curious minds
