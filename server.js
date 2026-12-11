// Tiny static server for the Mohr appointment flow chart. No dependencies.
// Railway sets PORT. Optional basic auth: set APP_USER and APP_PASS.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const USER = process.env.APP_USER;
const PASS = process.env.APP_PASS;
const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'));

http.createServer((req, res) => {
  if (req.url === '/health') { res.writeHead(200); return res.end('ok'); }
  if (USER && PASS) {
    const [type, token] = (req.headers.authorization || '').split(' ');
    const [u, p] = type === 'Basic' && token ? Buffer.from(token, 'base64').toString().split(/:(.*)/s) : [];
    if (u !== USER || p !== PASS) {
      res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Mohr flow chart"' });
      return res.end('Sign in required');
    }
  }
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer'
  });
  res.end(page);
}).listen(PORT, () => console.log(`Flow chart running on port ${PORT}`));
