import http from 'node:http'

http.createServer((req, res) => {
    res.writeHead(200, { 'content-Type': 'text/plain'});
    res.end('Hello World');

}).listen(8080, () => console.log(' server is running on http://localhost:8080'));