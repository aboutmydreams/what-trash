import test from 'node:test';
import assert from 'node:assert/strict';
import { handleGuideRequest } from '../src/guide/api.mjs';

const origin = 'https://regions.test';
const get = (path, init) => handleGuideRequest(new Request(origin + path, init));
const search = (area, q) => get('/api/lookup?' + new URLSearchParams({ area, q }));

test('catalogue counts match the selectable regions, rules, and local imports', async () => {
  const response = get('/api/regions');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const { counts, groups } = await response.json();
  const areas = groups.flatMap(group => group.areas);
  assert.equal(counts.groups, groups.length);
  assert.equal(counts.areas, areas.filter(area => !area.legacy).length);
  assert.equal(counts.curatedRules, areas.reduce((count, area) => count + area.examples.length, 0));
  assert.equal(counts.importedRules, areas.reduce((count, area) => count + area.importedRules, 0));
  assert.equal(areas.find(area => area.legacy).id, 'cn-legacy');
  assert.equal((await get('/api/health').json()).status, 'ok');
});

test('every visible example is served by its own area with a matching official source', async () => {
  const { groups } = await get('/api/regions').json();
  for (const area of groups.flatMap(group => group.areas).filter(area => !area.legacy)) {
    assert(area.examples.length > 0, area.id);
    for (const { id, label } of area.examples) {
      const result = await search(area.id, label).json();
      assert.equal(result.status, 'matched', [area.id, label].join(':'));
      assert.equal(result.area.id, area.id);
      assert.equal(result.rule.id, id);
      assert.equal(result.rule.item, label);
      assert.equal(result.source.type, 'curated_official');
      assert.equal(result.source.url, result.rule.url);
    }
  }
});

test('same item retains distinct local directions and authoritative provenance', async () => {
  for (const [area, direction] of [
    ['jp-yokohama', /不要压扁/],
    ['jp-osaka', /尽量压扁/],
    ['jp-fukuoka', /不可燃垃圾/],
  ]) {
    const response = search(area, '易拉罐怎么扔？');
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    const { status, area: selected, rule, trace, source } = await response.json();
    assert.equal(status, 'matched');
    assert.equal(selected.id, area);
    assert.match(rule.action, direction);
    assert.equal(trace.at(-1).step, 'curated_exact');
    assert.equal(source.type, 'curated_official');
    assert.equal(source.url, rule.url);
    assert.equal(new URL(source.url).protocol, 'https:');
  }
});

test('local import and unknown fallback never leak across areas', async () => {
  const imported = await search('jp-yokohama', '厚紙').json();
  assert.equal(imported.status, 'matched');
  assert.match(imported.rule.category, /古紙/);
  assert.equal(imported.source.type, 'official_dataset');
  assert.equal(imported.source.snapshot, '2026-02');
  assert.equal(imported.trace.at(-1).step, 'yokohama_exact');

  for (const [region, query] of [['jp-osaka', '厚紙'], ['jp-yokohama', 'constructor'], ['us-nyc', '本地未收录012']]) {
    const unknown = await search(region, query).json();
    assert.equal(unknown.status, 'unknown');
    assert.equal(unknown.area.id, region);
    assert.equal(unknown.rule, null);
    assert.equal(unknown.source.url, unknown.area.guide);
    assert.equal(unknown.source.type, 'official_guide');
    assert.equal(unknown.trace.at(-1).outcome, 'fallback');
  }
});

test('malformed queries use 400; unknown routes/areas use 404; mutations use 405', async () => {
  for (const query of [
    '/api/lookup?q=can',
    '/api/lookup?area=jp-yokohama',
    '/api/lookup?area=jp-yokohama&q=%20',
    '/api/lookup?area=jp-yokohama&q=%00',
    '/api/lookup?area=jp-yokohama&q=%21',
    '/api/lookup?area=jp-yokohama&q=can&q=bottle',
    '/api/lookup?area=jp-yokohama&area=jp-osaka&q=can',
    '/api/lookup?area=jp-yokohama&q=' + 'a'.repeat(81),
  ]) assert.equal(get(query).status, 400, query);

  assert.equal(search('test-unknown', 'can').status, 404);
  assert.equal(search('cn-legacy', 'can').status, 404);
  assert.equal(get('/api/missing').status, 404);
  assert.equal(get('/assets/test.js'), null);
  const denied = get('/api/lookup', { method: 'POST' });
  assert.equal(denied.status, 405);
  assert.equal(denied.headers.get('allow'), 'GET');
  assert.equal((await denied.json()).error, 'method_not_allowed');
});

test('legacy uses bundled dataset and keeps compatible response without external requests', async () => {
  const known = await get('/trash?' + new URLSearchParams({ name: '碎陶瓷是什么垃圾？' })).json();
  assert.equal(known.status, 1);
  assert.match(known.content, /干垃圾.*仅供参考/);
  const unknown = await get('/trash?name=constructor').json();
  assert.equal(unknown.status, 0);
  assert.match(unknown.content, /没有收录/);
  assert.equal(get('/trash?name=' + 'x'.repeat(201)).status, 400);
});
