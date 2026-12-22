import http from 'node:http';
http.createServer((req, res) => {
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ ok: true, uptime_s: Math.round(process.uptime()) }));
}).listen(8080, '0.0.0.0');
