const http = require('http');
const logger = require('./modules/logger');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  logger.log(`Incoming request: ${req.method} ${req.url}`);

  res.setHeader('Content-Type', 'text/plain');

  if (req.url === '/' && req.method === 'GET') {
    res.statusCode = 200;
    res.end('Welcome to Node Server');
  } else if (req.url === '/about' && req.method === 'GET') {
    res.statusCode = 200;
    res.end('About Page');
  } else if (req.url === '/contact' && req.method === 'GET') {
    res.statusCode = 200;
    res.end('Contact Page');
  } else {
    res.statusCode = 404;
    res.end('404 Error: Route Not Found');
  }
});

if (require.main === module) {
  server.listen(PORT, () => {
    logger.log(`Server running at http://localhost:${PORT}/`);
  });
}

module.exports = server;
