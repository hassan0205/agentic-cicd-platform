const http = require('http');

const APP_NAME = 'Agentic CI/CD Platform';
const APP_VERSION = '1.0.0';
const START_TIME = new Date();

const server = http.createServer((req, res) => {
  const now = new Date();
  
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      name: APP_NAME,
      version: APP_VERSION,
      status: 'running',
      timestamp: now.toISOString(),
      uptime: Math.floor((now - START_TIME) / 1000) + ' seconds'
    }, null, 2));
  } 
  else if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'healthy',
      timestamp: now.toISOString(),
      memory: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB'
    }));
  }
  else if (req.url === '/ready') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ready: true,
      timestamp: now.toISOString()
    }));
  }
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`[${new Date().toISOString()}] ${APP_NAME} v${APP_VERSION} running on port ${PORT}`);
});

process.on('SIGTERM', () => {
  console.log('Shutting down gracefully');
  server.close(() => process.exit(0));
});
