const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-type": "text/plain"});
    res.end("Hello Docker beginner");
});

server.listen(3000, ()=> {
    console.log("Server is running at port 3000");
});