const { fstat } = require('fs');
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    console.log('Request baru Client');
    console.log('host', req.headers.host);
    console.log('path', req.url);
    console.log('method', req.method);

    
    // res.setHeader('Content-Type', 'text/html');
    // res.write('<h1>Test Teman Koding</h1>');
    // res.write('<h2>Hello Teman Ngoding</h2>');

    fs.readFile('View/index.html', (err, data) => {
        if (err) {
            console.log(err);
        } else {
            res.setHeader('Content-Type', 'text/html');
            res.write(data);
        }
    });
});



server.listen(3000);