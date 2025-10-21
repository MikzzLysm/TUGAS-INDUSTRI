const http = require('http');

const server = http.createServer((req, res) => {
    console.log('Request baru Client');
    console.log('host', req.headers.host);
    console.log('path', req.url);
    console.log('method', req.method);
    res.setHeader('Content-Type', 'text/html');
    res.write('<h1>Test teman koding</h1>');
    res.write('<h2>Hello teman koding</h2>');
});

server.listen(3000, 'localhost', () => {
    console.log('listening for requests on port 3000');
});