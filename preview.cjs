// Local preview server. No packages required; only serves files in this folder.
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname;
const mime = {'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.ico':'image/x-icon','.mp4':'video/mp4','.m3u8':'application/vnd.apple.mpegurl','.ts':'video/mp2t','.m4s':'video/iso.segment'};
const server = http.createServer((req,res) => {
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
    let filename;
    try { filename = path.resolve(root, '.' + decodeURIComponent(new URL(req.url,'http://localhost').pathname)); } catch (_) { res.writeHead(400).end(); return; }
    if (filename === root) filename = path.join(root,'index.html');
    if (!filename.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    fs.stat(filename,(error,stat) => {
        if (error || !stat.isFile()) { res.writeHead(404).end(); return; }
        const headers = {'Content-Type':mime[path.extname(filename)] || 'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'};
        let start = 0, end = stat.size - 1, status = 200;
        if (req.headers.range) {
            const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
            if (!match || (!match[1] && !match[2])) { res.writeHead(416,{'Content-Range':`bytes */${stat.size}`}).end(); return; }
            if (!match[1]) start = Math.max(0,stat.size - Number(match[2]));
            else { start = Number(match[1]); if (match[2]) end = Math.min(end,Number(match[2])); }
            if (start > end || start >= stat.size) { res.writeHead(416,{'Content-Range':`bytes */${stat.size}`}).end(); return; }
            headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`; status = 206;
        }
        headers['Content-Length'] = Math.max(0,end-start+1);
        res.writeHead(status,headers);
        if (req.method === 'HEAD' || stat.size === 0) { res.end(); return; }
        const stream = fs.createReadStream(filename,{start,end});
        stream.on('error',() => res.destroy()); res.on('close',()=>stream.destroy()); stream.pipe(res);
    });
});
server.listen(0,'127.0.0.1',()=>console.log(`Portfolio preview: http://127.0.0.1:${server.address().port}/#portfolio`));
