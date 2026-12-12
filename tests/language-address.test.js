// Each language has its own address, ?lang=id (docs/FAMILY.md, principle 6),
// so a link or a search engine can open Glass Qubit in that language.
// index.html and sitemap.xml list the addresses for search engines; this test
// keeps them in step with the languages a learner can choose (i18n.js).
// detectLocale's order (the address first) is checked in tests/i18n.test.js.
// Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import en from '../locales/en.js';
import { availableLocales, detectLocale, languageAddress } from '../i18n.js';

const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sitemap = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');

/** hreflang → address, for every language a learner can choose and the default. */
const expected = new Map([
  ...availableLocales().map(code => [code, languageAddress(code)]),
  ['x-default', languageAddress()]
]);

const alternates = xml => new Map(
  [...xml.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2]])
);

test('the address of each language opens Glass Qubit in it, before the saved choice', () => {
  for (const code of availableLocales()) {
    const search = new URL(languageAddress(code)).search;
    assert.equal(detectLocale({ search, saved: 'en', languages: ['en-US'] }), code);
  }
});

test('index.html names the address of every language and the default', () => {
  assert.deepEqual(alternates(index), expected);
});

test('index.html describes Glass Qubit in English, as the default address does at first', () => {
  assert.ok(index.includes(`<meta name="description" content="${en['meta.description']}" />`));
});

test('the sitemap lists every address, each with all the others', () => {
  const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]);
  assert.deepEqual(entries.map(entry => /<loc>([^<]+)<\/loc>/.exec(entry)[1]).sort(), [...expected.values()].sort());
  for (const entry of entries) assert.deepEqual(alternates(entry), expected);
});
