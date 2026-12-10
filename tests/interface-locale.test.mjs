import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {copy,detectLocale,resolveLocale} from '../src/guide/i18n.mjs';
import {catalogue} from '../src/guide/catalogue.mjs';
import {itemName} from '../src/guide/localized-data.mjs';
import {handleGuideRequest} from '../src/guide/api.mjs';

test('first supported browser language wins; English fallback; valid explicit choice wins',()=>{
  assert.equal(detectLocale(['de-DE','ja-JP','en-US']),'ja');
  assert.equal(detectLocale(['zh-Hant-TW','en']),'zh-CN');
  assert.equal(detectLocale(['fr-FR','en-GB','ja']),'en');
  assert.equal(detectLocale(['ru-RU']),'en');
  assert.equal(detectLocale([]),'en');
  assert.equal(resolveLocale('ja',['zh-CN']),'ja');
  assert.equal(resolveLocale('__proto__',['ja-JP']),'ja');
  assert.equal(resolveLocale(null,['zh-CN']),'zh-CN');
});
test('all three interface dictionaries have the same keys and nonempty strings',()=>{
  for(const messages of Object.values(copy)) {
    assert.deepEqual(Object.keys(messages).sort(),Object.keys(copy.en).sort());
    assert.ok(Object.values(messages).every(text=>typeof text==='string' && text.trim()));
  }
});
const areas=catalogue.groups.flatMap(g=>g.areas).filter(a=>!a.legacy);
function lookup(area,q) {
  return handleGuideRequest(new Request('http://example.test/api/lookup?'+new URLSearchParams({area,q}))).json();
}
test('typing a displayed name in any language retrieves the same named rule',async()=>{
  for(const area of areas) for(const id of Object.keys(area.rules)) for(const locale of ['en','zh-CN','ja']) {
    const query=itemName(id,catalogue.items[id].label,locale);
    const body=await lookup(area.id,query);
    assert.equal(body.rule?.id,id,area.id+' '+locale+' '+query);
  }
});
test('generic can names never return disposal instructions across jurisdictions',async()=>{
  for(const area of areas) for(const query of ['can','ＣＡＮ？','缶','空き缶','空罐']) {
    const body=await lookup(area.id,query);
    assert.equal(body.status,'needs_clarification');
    assert.equal(body.rule,null);
    assert.equal(body.source.url,area.guide);
    assert.equal(body.trace.at(-1).step,'can_type');
  }
  const spray=await lookup('jp-yokohama','スプレー缶');
  assert.notEqual(spray.rule?.id,'can');
});
test('default English and both translated READMEs contain reciprocal local links',async()=>{
  const filenames=['README.md','README.zh-CN.md','README.ja.md'];
  for(const file of filenames) {
    const source=await readFile(new URL('../'+file,import.meta.url),'utf8');
    for(const sibling of filenames.filter(n=>n!==file)) assert.ok(source.includes(']('+sibling+')'),file+' links to '+sibling);
  }
});
