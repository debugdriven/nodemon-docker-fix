const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Docker with -L flag!',
    status: 'Nodemon is watching AND reloading! 🎉',
    timestamp: new Date().toISOString(),
    tip: 'The -L flag enables legacy watch (polling mode)'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', reloading: true });
});

app.get('/test', (req, res) => {
  res.json({ 
    message: 'This endpoint was added after starting!',
    proof: 'Nodemon reloaded successfully'
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('✅ Nodemon with -L flag is watching for changes!');
  console.log('Try changing this file - nodemon WILL reload!');
});
