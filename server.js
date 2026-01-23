const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

function getLocalIP() {
    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
        for (const net of nets[name]) {
            if (net.family === 'IPv4' && !net.internal) return net.address;
        }
    }
    return '127.0.0.1';
}

const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url);
    let fPath = path.join(__dirname, 'public', url === '/' ? 'index.html' : url);
    fs.readFile(fPath, (err, data) => {
        if (err) { res.writeHead(404); res.end('Not Found'); }
        else {
            const ext = path.extname(fPath);
            const mime = {'.html':'text/html','.css':'text/css','.js':'text/javascript'}[ext] || 'text/plain';
            res.writeHead(200, {'Content-Type': mime + '; charset=utf-8'});
            res.end(data);
        }
    });
});

const IP = getLocalIP();
server.listen(3000, '0.0.0.0', () => {
    console.log(`\n=== Safe Hub: Private Edition ===`);
    console.log(`Адрес: http://${IP}:3000/register.html\n`);
});