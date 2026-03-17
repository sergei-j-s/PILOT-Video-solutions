const http  = require('http');
const https = require('https');

const PORT        = 3000;
const API_URL     = 'https://pilot-gps.com/api/api.php?cmd=list&node=1';
const CREDENTIALS = Buffer.from('demo:demo').toString('base64');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.url !== '/api/fleet') {
    res.writeHead(404);
    res.end(JSON.stringify({ code: -1, msg: 'Not found' }));
    return;
  }

  const options = {
    headers: { Authorization: `Basic ${CREDENTIALS}` },
  };

  https.get(API_URL, options, (upstream) => {
    let data = '';
    upstream.on('data', (chunk) => { data += chunk; });
    upstream.on('end', () => {
      res.writeHead(upstream.statusCode);
      res.end(data);
    });
  }).on('error', (err) => {
    res.writeHead(502);
    res.end(JSON.stringify({ code: -1, msg: `Proxy error: ${err.message}` }));
  });
});

server.listen(PORT, () => {
  console.log(`Fleet proxy running → http://localhost:${PORT}/api/fleet`);
});
