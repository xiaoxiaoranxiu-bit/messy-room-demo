// Tiny static server for the 杂乱房间大收纳 demo on Altare.
// Serves the single self-contained index.html on 0.0.0.0:$PORT.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const FILE = path.join(__dirname, 'index.html');
const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('ok');
    return;
  }
  fs.readFile(FILE, (err, data) => {
    if (err) {
      res.writeHead(500, { 'content-type': 'text/plain' });
      res.end('error');
      return;
    }
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
    });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`demo listening on 0.0.0.0:${PORT}`);
});
