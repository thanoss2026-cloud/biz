const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2'
};

// Canlıdaki (Vercel) temiz adresler ve yönlendirmeler yerelde de çalışsın
const REWRITES = Object.fromEntries(require('./vercel.json').rewrites.map(r => [r.source, r.destination]));

const server = http.createServer((req, res) => {
    let reqUrl = req.url.split('?')[0];
    reqUrl = REWRITES[reqUrl] || reqUrl;
    if (reqUrl === '/' || reqUrl === '') reqUrl = '/index.html';
    if (!path.extname(reqUrl)) reqUrl += '.html';
    
    let filePath = path.join(__dirname, reqUrl);
    
    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('404 Dosya Bulunamadı');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, { 'Content-Type': contentType });
        fs.createReadStream(filePath).pipe(res);
    });
});

server.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} üzerinde çalışıyor`);
});
