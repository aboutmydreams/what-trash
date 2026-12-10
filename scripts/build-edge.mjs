import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

function vite(config, env = process.env) {
  const args = ['node_modules/vite/bin/vite.js', 'build'];
  if (config) args.push('--config', config);
  const result = spawnSync(process.execPath, args, { env, stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

vite(null, { ...process.env, VITE_EDGE_GUIDE: '1' });
const types = {html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',
  css:'text/css; charset=utf-8',json:'application/json',jpg:'image/jpeg',png:'image/png',
  svg:'image/svg+xml',ico:'image/x-icon',woff2:'font/woff2'};
const assets = Object.create(null);
function walk(dir) {
  for (const file of readdirSync(join('build', dir), {withFileTypes: true})) {
    const name = join(dir, file.name);
    if (file.isDirectory()) { walk(name); continue; }
    const type = types[name.split('.').at(-1)];
    if (!type) throw Error('Unsupported frontend asset type: ' + name);
    assets['/' + name] = [type, readFileSync(join('build', name)).toString('base64')];
  }
}
walk('');
mkdirSync('dist', {recursive:true});
writeFileSync('dist/worker-entry.mjs', `
import { handleGuideRequest } from '../src/guide/api.mjs';
const assets = ${JSON.stringify(assets)};
export default {
  fetch(request) {
    const api = handleGuideRequest(request);
    if (api) return api;
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {status:405, headers:{allow:'GET, HEAD'}});
    }
    const pathname = new URL(request.url).pathname;
    const key = pathname === '/' ? '/index.html' : pathname;
    if (!Object.hasOwn(assets,key)) return new Response('Not found',{status:404});
    const [type,base64] = assets[key];
    const data = request.method === 'HEAD' ? null : Uint8Array.from(atob(base64), c=>c.charCodeAt(0));
    return new Response(data,{headers:{
      'content-type':type,'x-content-type-options':'nosniff',
      'cache-control':key.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache'
    }});
  }
};
`);
vite('scripts/edge.vite.config.mjs');
