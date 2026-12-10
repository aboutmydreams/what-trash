import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const code = readFileSync('dist/server/index.js','utf8');
const {default:worker} = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
const request = (path,method='GET') => worker.fetch(new Request('https://what-trash.example'+path,{method}));
const json = async(path, expected=200, method='GET') => {
  const res=await request(path,method);
  assert.equal(res.status,expected,path);
  return res.json();
};
const html = await (await request('/?view=backend')).text();
assert.match(html,/id="root"/);
for (const [, asset] of html.matchAll(/(?:src|href)="\.\/(assets\/[^"]+)"/g)) {
  assert.equal((await request('/'+asset)).status,200,asset);
  assert.equal((await request('/'+asset,'HEAD')).status,200,asset);
}
assert.equal((await request('/absent')).status,404);
assert.deepEqual(await json('/api/health'),{status:'ok'});
const catalogue=await json('/api/regions');
assert(catalogue.counts.areas>=29);
assert(catalogue.counts.curatedRules>=61);
assert.equal(catalogue.counts.importedRules,339);
const lookup=(area,q)=>json('/api/lookup?'+new URLSearchParams({area,q}));
assert.match((await lookup('jp-sapporo','PET瓶')).rule.action,/不压扁/);
assert.match((await lookup('jp-sendai','PET瓶')).rule.action,/黄色容器，不装袋/);
assert.match((await lookup('jp-nagoya','beverage can')).rule.action,/中川区和港区/);
assert.match((await lookup('jp-takamatsu','PET瓶')).rule.action,/乳白色/);
assert.equal((await lookup('jp-yokohama','厚紙')).source.type,'official_dataset');
assert.equal((await lookup('jp-osaka','厚紙')).status,'unknown');
assert.equal((await lookup('au-sydney','can')).status,'needs_clarification');
assert.equal((await lookup('jp-kobe','未收录测试物品')).source.type,'official_guide');
assert.equal((await json('/api/lookup?area=not-a-city&q=x',404)).error,'unknown_area');
assert.equal((await json('/api/lookup?area=jp-kobe&q=a&q=b',400)).error,'invalid_query');
assert.equal((await json('/api/lookup',405,'POST')).error,'method_not_allowed');
assert.match((await json('/trash?name='+encodeURIComponent('碎陶瓷'))).content,/干垃圾/);
console.log('Production Worker: HTML/JS/CSS, health, counts, municipality differences, source trace, errors and legacy passed.');
