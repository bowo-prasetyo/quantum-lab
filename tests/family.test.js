// The Help page links to both sister apps (docs/FAMILY.md), plainly: no
// tracking or language parameters, and the sentence names both in every
// language (i18n.test.js checks the translations keep both placeholders).
// Run with: npm test

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import en from '../locales/en.js';

const help = readFileSync(new URL('../pages/help.js', import.meta.url), 'utf8');

test('the Help page links to Physica and Quantica with plain addresses', () => {
  const urls = [...help.matchAll(/'(https:\/\/bowo-prasetyo\.github\.io\/[^']*)'/g)].map(m => m[1]);
  assert.deepEqual(urls, [
    'https://bowo-prasetyo.github.io/physics-lab/',
    'https://bowo-prasetyo.github.io/quantum-mechanics/'
  ]);
  for (const name of ['physica', 'quantica']) {
    assert.match(help, new RegExp(`<template #${name}><a :href="sisterUrls\\.${name}" lang="en">`));
  }
});

test('the sister-app sentence names both apps', () => {
  assert.deepEqual([...en['help.sister'].matchAll(/\{(\w+)\}/g)].map(m => m[1]), ['physica', 'quantica']);
});
