// Links between Glass Qubit and its sister apps (docs/FAMILY.md): the Help
// page's plain links, and the content bridges between lessons and the
// sisters' pages. The addresses are plain: no tracking parameters, only the
// learner's language, which all three apps read (principle 6). i18n.test.js checks the translations of the Help sentence keep
// both placeholders.
// Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import en from '../locales/en.js';
import { LOCALES } from '../locales/index.js';
import { LESSONS } from '../lessons.js';
import { SISTER_URLS, INSTRUMENTS_URL, instrumentsUrl, sisterUrl, sisterPageUrl, LINKED_FROM_SISTERS } from '../family.js';

const help = readFileSync(new URL('../pages/help.js', import.meta.url), 'utf8');

test('the Help page links to Physica and Quantica in the learner\'s language', () => {
  assert.deepEqual(SISTER_URLS, {
    physica: 'https://bowo-prasetyo.github.io/physics-lab/',
    quantica: 'https://bowo-prasetyo.github.io/quantum-mechanics/'
  });
  assert.equal(sisterUrl('physica', 'ja'), 'https://bowo-prasetyo.github.io/physics-lab/?lang=ja');
  assert.equal(sisterUrl('quantica', 'id'), 'https://bowo-prasetyo.github.io/quantum-mechanics/?lang=id');
  assert.match(help, /physica: sisterUrl\('physica', this\.\$locale\), quantica: sisterUrl\('quantica', this\.\$locale\)/);
  for (const name of ['physica', 'quantica']) {
    assert.match(help, new RegExp(`<template #${name}><a :href="sisterUrls\\.${name}" lang="en">`));
  }
});

test('the Help page links to Instruments, the page of all the apps, in the learner\'s language, with a plain address', () => {
  assert.equal(INSTRUMENTS_URL, 'https://bowo-prasetyo.github.io/projects/');
  assert.equal(instrumentsUrl('en'), 'https://bowo-prasetyo.github.io/projects/');
  assert.equal(instrumentsUrl('id'), 'https://bowo-prasetyo.github.io/projects/id/');
  assert.equal(instrumentsUrl('ja'), 'https://bowo-prasetyo.github.io/projects/ja/');
  assert.equal(instrumentsUrl('en-XA'), 'https://bowo-prasetyo.github.io/projects/');
  for (const code of Object.keys(LOCALES)) {
    const url = new URL(instrumentsUrl(code));
    assert.equal(url.search + url.hash, '', `no parameters in ${code}`);
  }
  assert.match(help, /instrumentsUrl\(\) \{\s*return instrumentsUrl\(this\.\$locale\);/);
  assert.match(help, /<a :href="instrumentsUrl"><svg class="instruments-mark"[^>]*aria-hidden="true"/);
  for (const [code, { messages }] of Object.entries(LOCALES)) {
    assert.match(messages['help.instruments'], /\{name\}/, `help.instruments in ${code}`);
  }
});

test('the sister-app sentence names both apps', () => {
  assert.deepEqual([...en['help.sister'].matchAll(/\{(\w+)\}/g)].map(m => m[1]), ['physica', 'quantica']);
});

test('two lessons bridge to Quantica: the Bloch sphere to Stern–Gerlach, correlation to the Bell test', () => {
  const bridges = LESSONS.filter(l => l.bridge).map(l => [l.id, sisterPageUrl(l.bridge.app, l.bridge.path, 'ja')]);
  assert.deepEqual(bridges, [
    ['bloch-sphere', 'https://bowo-prasetyo.github.io/quantum-mechanics/?lang=ja#/spin/stern-gerlach'],
    ['correlation-vs-entanglement', 'https://bowo-prasetyo.github.io/quantum-mechanics/?lang=ja#/entanglement/bell-test']
  ]);
});

test('a bridge has its words, and only a lesson with a bridge has them, in every language', () => {
  // The real languages; the pseudo-locale (en-XA) is generated from English
  for (const code of ['en', 'id', 'ja']) {
    const lessons = LOCALES[code].content?.lessons ?? {};
    for (const lesson of LESSONS) {
      const words = lessons[lesson.id]?.bridge;
      if (!lesson.bridge) {
        assert.equal(words, undefined, `${code}: ${lesson.id} has bridge words but no bridge`);
        continue;
      }
      if (code !== 'en' && words === undefined) continue; // falls back to English
      assert.equal(typeof words?.text, 'string', `${code}: ${lesson.id}.bridge.text`);
      // The link follows the sentence, which leads into it
      assert.match(words.text, /[:：]$/, `${code}: ${lesson.id}.bridge.text ends with a colon`);
      assert.match(words.link, /^Quantica[:：]/, `${code}: ${lesson.id}.bridge.link names the app`);
    }
  }
});

test('every lesson a sister app links to still exists', () => {
  const ids = new Set(LESSONS.map(l => l.id));
  for (const [app, lessons] of Object.entries(LINKED_FROM_SISTERS)) {
    for (const id of lessons) assert.ok(ids.has(id), `${app} links to #/lessons/${id}`);
  }
});
