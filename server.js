const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { WebSocketServer, WebSocket } = require('ws');

const page = fs.readFileSync(path.join(__dirname, 'index.html'));
const server = http.createServer((req, res) => {
  if (req.url !== '/') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(page);
});
const chat = new WebSocketServer({ server, maxPayload: 4096 });
chat.on('connection', socket => {
  socket.on('error', () => socket.terminate());
  socket.on('message', (raw, binary) => {
    const message = raw.toString().trim();
    if (binary || !message || message.length > 500) return;
    for (const client of chat.clients) {
      if (client.readyState === WebSocket.OPEN) client.send(message);
    }
  });
});
server.listen(process.env.PORT || 3000, '127.0.0.1');
