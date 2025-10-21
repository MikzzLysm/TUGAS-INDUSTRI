// const { fstat } = require('fs');
// const http = require('http');
// const fs = require('fs');

// const server = http.createServer((req, res) => {
//     console.log('Request baru Client');
//     console.log('host', req.headers.host);
//     console.log('path', req.url);
//     console.log('method', req.method);


    // let path = `./View/`;
    // switch (req.url) {
    //     case '/':
    //         path += 'index.html';
    //         res.statusCode = 200;
    //         break;
    //     case '/about':
    //         path += 'about.html';
    //         res.statusCode = 200;
    //         break;
    //     case '/contact':
    //         path += 'contact.html';
    //         res.statusCode = 200;
    //         break;
    //     default:
    //         path += '404.html';
    //     break;
    // }
    
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.sendFile('./View/index.html', { root: __dirname });
});
app.get('/about', (req, res) => {
    res.sendFile('./View/about.html', { root: __dirname });
});
app.get('/contact', (req, res) => {
    res.sendFile('./View/contact.html', { root: __dirname });
});
app.use((req, res) => {
    res.status(404).sendFile('./View/404.html', { root: __dirname });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});

    // fs.readFile(`${path}`  , (err, data) => {
    //     if (err) {
    //         console.log(err);
    //     } else {
    //         res.setHeader('Content-Type', 'text/html');
    //         res.write(data);
    //     }
    // });
// });



// server.listen(3000);