import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_SETTINGS, normalizeSettings } from '../src/settings-data.ts';

test('normalizeSettings returns the defaults for missing data', () => {
  assert.deepEqual(normalizeSettings(undefined), DEFAULT_SETTINGS);
  assert.deepEqual(normalizeSettings(null), DEFAULT_SETTINGS);
});

test('normalizeSettings returns the defaults for data that is not an object', () => {
  for (const raw of ['theme', 5, true, ['warm']]) {
    assert.deepEqual(normalizeSettings(raw), DEFAULT_SETTINGS, String(raw));
  }
});

test('normalizeSettings keeps valid values', () => {
  assert.deepEqual(normalizeSettings({ theme: 'warm', width: 400 }), { theme: 'warm', width: 400 });
});

test('normalizeSettings falls back to auto for an empty or non-string theme', () => {
  for (const theme of [null, '', 5, {}]) {
    assert.equal(normalizeSettings({ theme }).theme, 'auto', String(theme));
  }
});

test('normalizeSettings drops an unusable width and floors a fractional one', () => {
  for (const width of [0, -3, NaN, 'wide', null]) {
    assert.equal(normalizeSettings({ theme: 'dark', width }).width, undefined, String(width));
  }
  assert.equal(normalizeSettings({ width: 640.9 }).width, 640);
});

test('normalizeSettings ignores unknown keys', () => {
  assert.deepEqual(normalizeSettings({ theme: 'dark', extra: 1 }), { theme: 'dark' });
});
