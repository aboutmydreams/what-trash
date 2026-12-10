import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('the npm dependency tree does not contain node-tar or the legacy CRA toolchain', () => {
  const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf8'));
  assert.ok(lock.lockfileVersion >= 3);
  assert.ok(lock.packages['node_modules/vite']);
  for (const [path, entry] of Object.entries(lock.packages)) {
    const name = (entry.name ?? path.split('node_modules/').at(-1));
    assert.notEqual(name, 'tar', path);
    assert.notEqual(name, 'react-scripts', path);
  }
});
