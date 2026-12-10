import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const code = readFileSync('dist/server/index.js','utf8');
const {default: worker} = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
const port = Number(process.env.PORT ?? '3000');
createServer(async (req,res) => {
  try {
    if (!req.url?.startsWith('/') || req.url.startsWith('//')) {
      res.writeHead(400); res.end(); return;
    }
    const result = await worker.fetch(new Request('http://localhost' + req.url,{method:req.method}));
    res.writeHead(result.status,Object.fromEntries(result.headers));
    res.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    res.writeHead(500); res.end();
  }
}).listen(port,process.env.HOST ?? '0.0.0.0',()=>console.log('Local: http://127.0.0.1:'+port));
