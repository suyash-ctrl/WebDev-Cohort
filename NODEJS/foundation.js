const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/menu") {
    res.writeHead(200, {'content-type': 'application/json'})
  }
});
