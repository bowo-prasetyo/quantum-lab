// Browser test: the Help page links to both sister apps, Physica and
// Quantica (docs/FAMILY.md), with plain addresses that carry only the
// learner's language, in English and in each translation; and two lessons
// bridge to the Quantica experiment where their idea continues, in the
// learner's language, once the learner has predicted.

import { before, after, describe } from 'node:test';
import assert from 'node:assert/strict';

import { startBrowser, openPage, newContext, test } from './helpers.js';

let env;
before(async () => { env = await startBrowser(); });
after(() => env.close());

/** The links in one language: each sister opens in it (principle 6). */
const links = lang => [
  ['Physica', `https://bowo-prasetyo.github.io/physics-lab/?lang=${lang}`],
  ['Quantica', `https://bowo-prasetyo.github.io/quantum-mechanics/?lang=${lang}`]
];

async function sisterLinks(page) {
  return page.locator('.sister-app a').evaluateAll(links => links.map(a => [a.textContent, a.getAttribute('href')]));
}

describe('sister apps on the Help page', () => {
  test('links to Physica and Quantica', async () => {
    const { page, errors } = await openPage(env.browser, env.base + '#/help');
    try {
      const line = page.locator('.sister-app');
      assert.ok((await line.innerText()).startsWith('From the same lab: Physica, '));
      assert.match(await line.innerText(), /; and Quantica, experiments on the foundations of quantum physics/);
      assert.deepEqual(await sisterLinks(page), links('en'));
      assert.deepEqual(errors, []);
    } finally {
      await page.context().close();
    }
  });

  for (const [lang, start] of [['id', 'Dari lab yang sama: Physica, '], ['ja', '同じラボから：Physica。']]) {
    test(`links to both in the translation (${lang})`, async () => {
      const page = await (await newContext(env.browser)).newPage();
      try {
        await page.goto(env.base + `?lang=${lang}#/help`);
        await page.locator('.sister-app').waitFor();
        assert.ok((await page.locator('.sister-app').innerText()).startsWith(start));
        assert.deepEqual(await sisterLinks(page), links(lang));
      } finally {
        await page.context().close();
      }
    });
  }
});

describe('Instruments on the Help page', () => {
  for (const [lang, text, href] of [
    ['en', 'Instruments, all apps by Bowo Prasetyo', 'https://bowo-prasetyo.github.io/projects/'],
    ['id', 'Instruments, semua aplikasi Bowo Prasetyo', 'https://bowo-prasetyo.github.io/projects/id/'],
    ['ja', 'Instruments：Bowo Prasetyo のアプリ一覧', 'https://bowo-prasetyo.github.io/projects/ja/']
  ]) {
    test(`links to the page of all the apps (${lang})`, async () => {
      const page = await (await newContext(env.browser)).newPage();
      try {
        await page.goto(env.base + `?lang=${lang}#/help`);
        const link = page.locator('.instruments a');
        await link.waitFor();
        assert.equal((await link.innerText()).trim(), text);
        assert.equal(await link.getAttribute('href'), href);
      } finally {
        await page.context().close();
      }
    });
  }
});

describe('content bridges to Quantica', () => {
  // The last item names the button that brings the evidence: Show me, or
  // Check my result in a lesson with no steps
  const BRIDGES = [
    ['en', 'bloch-sphere', 'Quantica: the Stern–Gerlach experiment', 'https://bowo-prasetyo.github.io/quantum-mechanics/?lang=en#/spin/stern-gerlach', 'Show me'],
    ['ja', 'correlation-vs-entanglement', 'Quantica：ベルテスト', 'https://bowo-prasetyo.github.io/quantum-mechanics/?lang=ja#/entanglement/bell-test', '結果を確認']
  ];
  for (const [lang, id, text, href, evidence] of BRIDGES) {
    test(`${id} links to Quantica after the prediction and the evidence (${lang})`, async () => {
      const page = await (await newContext(env.browser)).newPage();
      try {
        await page.goto(env.base + `?lang=${lang}#/lessons/${id}`);
        await page.locator('.predict .option').first().waitFor();
        // The explanation, and the bridge with it, come after the prediction and the evidence
        assert.equal(await page.locator('.bridge-link a').count(), 0);
        await page.locator('.predict .option').first().click();
        await page.locator('.predict .verdict').waitFor();
        assert.equal(await page.locator('.bridge-link a').count(), 0, 'not before the evidence');
        await page.getByRole('button', { name: evidence, exact: true }).click();
        const link = page.locator('.bridge-link a');
        await link.waitFor();
        assert.deepEqual([await link.textContent(), await link.getAttribute('href')], [text, href]);
        assert.match(await page.locator('p.bridge').innerText(), /[:：]$/);
      } finally {
        await page.context().close();
      }
    });
  }

  test('a lesson without a bridge shows none', async () => {
    const page = await (await newContext(env.browser)).newPage();
    try {
      await page.goto(env.base + '#/lessons/bell-pair');
      await page.locator('.predict .option').first().click();
      await page.getByRole('button', { name: 'Show me', exact: true }).click();
      await page.locator('.check-result.pass').waitFor({ timeout: 10000 });
      assert.equal(await page.locator('.bridge, .bridge-link').count(), 0);
    } finally {
      await page.context().close();
    }
  });
});
