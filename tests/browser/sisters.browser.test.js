// Browser test: the Help page links to both sister apps, Physica and
// Quantica (docs/FAMILY.md), with plain addresses, in English and in each
// translation.

import { before, after, describe } from 'node:test';
import assert from 'node:assert/strict';

import { startBrowser, openPage, newContext, test } from './helpers.js';

let env;
before(async () => { env = await startBrowser(); });
after(() => env.close());

const LINKS = [
  ['Physica', 'https://bowo-prasetyo.github.io/physics-lab/'],
  ['Quantica', 'https://bowo-prasetyo.github.io/quantum-mechanics/']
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
      assert.deepEqual(await sisterLinks(page), LINKS);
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
        assert.deepEqual(await sisterLinks(page), LINKS);
      } finally {
        await page.context().close();
      }
    });
  }
});
