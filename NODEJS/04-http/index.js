const http = require("http");
const fs = require("fs");
//this takes a callback for incoming requests
const myServer = http.createServer((req, res) => {
  const log = `${Date.now()}: New Request Receive\n`;
  fs.appendFile("log.txt", log, (err, data) => {
    res.end("hello from server"); //end the response by this content
  });
  console.log("new request received.");
});
//listen is used to listen the server request at specified port, here it is 8000
myServer.listen(8000, () => console.log("server started"));
