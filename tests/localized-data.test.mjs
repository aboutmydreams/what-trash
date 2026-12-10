import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue } from '../src/guide/catalogue.mjs';
import { groupName, areaName, itemName, areaContext, localRule } from '../src/guide/localized-data.mjs';

test('all curated rules have translated names, categories, actions, and unchanged provenance', () => {
  for (const g of catalogue.groups) {
    assert.match(groupName(g, 'en'), /[a-z]/i);
    for (const a of g.areas) {
      assert.match(areaName(a, 'en'), /[a-z]/i);
      if (a.context) {
        assert.match(areaContext(a, 'en'), /[a-z]/i);
        assert.notEqual(areaContext(a, 'ja'), a.context);
      }
      for (const [id,row] of Object.entries(a.rules ?? {})) {
        const orig={id,item:catalogue.items[id].label,...row};
        for (const locale of ['en','ja']) {
          const translated=localRule(a.id,orig,locale);
          assert.notEqual(translated.action,orig.action, a.id + '/' + id);
          assert.notEqual(translated.category,orig.category, a.id + '/' + id);
          assert.equal(translated.item,itemName(id,null,locale));
          assert.equal(translated.url,orig.url);
        }
        assert.deepEqual(localRule(a.id,orig,'zh-CN'),orig);
      }
    }
  }
});
test('imported Japanese names and categories are never replaced and unknowns stay unknown', () => {
  const orig={item:'厚紙',category:'古紙',url:'https://example.org',action:'市政府指南'};
  const translated=localRule('jp-yokohama',orig,'en');
  assert.equal(translated.item,orig.item);
  assert.equal(translated.category,orig.category);
  assert.equal(translated.url,orig.url);
  assert.match(translated.action,/Japanese/);
  assert.equal(localRule('jp-yokohama',null,'ja'),null);
});
