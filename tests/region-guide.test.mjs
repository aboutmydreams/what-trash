import assert from 'node:assert/strict';
import { test } from 'node:test';
import { catalogue } from '../src/guide/catalogue.mjs';
import { findRule, findYokohamaRule, normalizeItem } from '../src/guide/lookup.mjs';

const areas = catalogue.groups.flatMap(group => group.areas);
const getArea = id => areas.find(area => area.id === id);
const lookup = (id, query) => findRule(getArea(id), catalogue.items, query);

test('sources use HTTPS; each city has rules, unique aliases and a verified source', () => {
  const ids = new Set();
  for (const area of areas) {
    assert(!ids.has(area.id), area.id);
    ids.add(area.id);
    if (area.legacy) {
      assert.equal(area.id, 'cn-legacy');
      assert.equal(area.rules, undefined);
      continue;
    }
    assert.equal(new URL(area.guide).protocol, 'https:');
    if (area.collection) assert.equal(new URL(area.collection).protocol, 'https:');
    assert(Object.keys(area.rules).length > 0, area.id);
    const aliases = new Map();
    for (const [id, rule] of Object.entries(area.rules)) {
      assert.equal(new URL(rule.url).protocol, 'https:');
      assert.ok(rule.action && rule.category);
      for (const raw of catalogue.items[id].aliases) {
        const alias = normalizeItem(raw);
        assert(!aliases.has(alias) || aliases.get(alias) === id, [area.id, alias]);
        aliases.set(alias, id);
      }
    }
  }
});

test('same item gets different directions in Yokohama, Osaka and Fukuoka', () => {
  assert.match(lookup('jp-yokohama', '易拉罐怎么扔？').action, /不要压扁/);
  assert.match(lookup('jp-osaka', '飲料缶').action, /尽量压扁/);
  assert.match(lookup('jp-fukuoka', 'ＢＥＶＥＲＡＧＥ　ＣＡＮ').category, /不可燃/);
});

test('Japanese PET sorting stays local and supports local aliases', () => {
  assert.match(lookup('jp-kyoto', 'ペットボトルの捨て方').action, /不要压扁/);
  assert.match(lookup('jp-fukuoka', 'ペットボトル').action, /归可燃垃圾/);
  assert.match(lookup('jp-yokohama', 'ペットボトル').action, /塑料资源/);
});

test('unlisted, ambiguous, and dangerous items get no guessed result', () => {
  assert.equal(lookup('jp-osaka', '锂电池'), null);
  assert.equal(lookup('sg-singapore', 'PET瓶'), null);
  assert.equal(lookup('us-nyc', '披萨盒'), null);
  assert.equal(lookup('cn-legacy', '易拉罐'), null);
  assert.equal(lookup('jp-unknown', '易拉罐'), null);
  assert.equal(findRule({rules:{one:{},two:{}}},{one:{aliases:['x']},two:{aliases:['X']}},'X'), null);
});

test('Yokohama imports the official exact-name subset without leaking it to another city', async () => {
  const { readFile } = await import('node:fs/promises');
  const input = new URL('../src/guide/data/yokohama-feb2026.json', import.meta.url);
  const dataset = JSON.parse(await readFile(input, 'utf8'));
  assert.ok(Object.keys(dataset.entries).length >= 300);
  assert.match(dataset.sourceSha256, /^[a-f0-9]{64}$/);
  assert.match(findYokohamaRule(getArea('jp-yokohama'), dataset, '厚紙').category, /古紙/);
  assert.equal(findYokohamaRule(getArea('jp-osaka'), dataset, '厚紙'), null);
  assert.equal(findYokohamaRule(getArea('jp-yokohama'), dataset, '電池'), null);
  assert.equal(findYokohamaRule(getArea('jp-yokohama'), dataset, '紙'), null);
  assert.equal(findYokohamaRule(getArea('jp-yokohama'), dataset, 'constructor'), null);
});
