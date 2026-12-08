const http = require("http");
const net = require("net");

const server = http.createServer((req, res) => {
  res.writeHead(502);
  res.end();
});

server.on("connect", (req, clientSocket, head) => {
  console.log(`[PROXY CONNECT] ${req.url}`);
  const [host, port] = req.url.split(":");
  const upstream = net.connect(Number(port) || 443, host, () => {
    clientSocket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
    upstream.write(head);
    upstream.pipe(clientSocket);
    clientSocket.pipe(upstream);
  });
  upstream.on("error", () => clientSocket.destroy());
});

server.listen(8888, "127.0.0.1", () => {
  console.log("Forwarding proxy listening on http://127.0.0.1:8888");
});
