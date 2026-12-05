// Formulas hold symbols, not words (docs/FAMILY.md, principle 6). Glass Qubit
// writes its notation in the text itself (|01⟩, ⟨XX⟩, Tr ρ², |a|², 0.707²),
// so this test reads every message and every lesson, Concepts and Help text:
// - each language writes the same notation as the English it translates, so
//   a formula reads the same in every language;
// - no notation holds a word (|amplitude|²), only symbols, Pauli strings and
//   named functions. The translated text around it says what a symbol means
//   ("its amplitude, a").
// Run with: npm test

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import { LOCALES, DEFAULT_LOCALE } from '../locales/index.js';

/** Every text in a messages or content object, by its path. */
function texts(value, path = '', out = new Map()) {
  if (typeof value === 'string') out.set(path, value);
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) texts(child, path ? `${path}.${key}` : key, out);
  }
  return out;
}

/** A piece of text is notation when it holds one of these. */
const NOTATION = /[|⟨⟩≈²³√ρθφπψ⊗†₀₁₂₃^]/;

/**
 * The notation in a text, in order of appearance sorted for comparison.
 * Placeholders are filled in at run time and checked where they are built.
 * Numbers follow the language's decimal separator (docs/I18N.md, Numbers),
 * so 0.707 and 0,707 count as the same. A particle a language attaches to a
 * state, as in Indonesian |0⟩-lah, is grammar, not notation.
 */
function notation(text) {
  return text
    .replace(/\{\w+\}/g, ' ')
    .replace(/\d+[.,]\d+/g, '#')
    .split(/[\s、。，,;:：（）()「」*぀-ヿ㐀-鿿]+/u)
    .map(token => token.replace(/^[.\-–—]+|[.!?…]+$/g, '').replace(/⟩-\p{L}+$/u, '⟩'))
    .filter(token => NOTATION.test(token))
    .sort();
}

/** Letters allowed together in notation: Pauli strings such as XX, XXX and ZᵢZⱼ, and named functions. */
const PAULI_STRING = /^[IXYZᵢⱼ]+$/u;
const FUNCTIONS = new Set(['cos', 'sin']);
const wordsIn = token => (token.match(/\p{L}{2,}/gu) ?? []).filter(word => !PAULI_STRING.test(word) && !FUNCTIONS.has(word));

const languages = Object.entries(LOCALES).filter(([code, locale]) => code !== DEFAULT_LOCALE && !locale.pseudo);
const english = LOCALES[DEFAULT_LOCALE];

for (const part of ['messages', 'content']) {
  describe(`notation in ${part}`, () => {
    test('finds the notation it checks', () => {
      // Kets such as |0⟩ occur throughout; finding few would mean the pattern broke.
      const found = [...texts(english[part]).values()].flatMap(notation);
      assert.ok(found.length > 20, `only ${found.length} pieces of notation`);
    });

    test('holds symbols, not words', () => {
      const found = [];
      for (const [code, locale] of Object.entries(LOCALES)) {
        if (locale.pseudo) continue;
        for (const [path, text] of texts(locale[part])) {
          for (const token of notation(text)) {
            for (const word of wordsIn(token)) found.push(`${code} ${path}: ${word} in ${token}`);
          }
        }
      }
      assert.deepEqual(found, []);
    });

    for (const [code, locale] of languages) {
      test(`${code} writes the same notation as English`, () => {
        const differ = [];
        const translated = texts(locale[part]);
        for (const [path, text] of texts(english[part])) {
          if (!translated.has(path)) continue;
          const expected = notation(text).join(' ');
          const actual = notation(translated.get(path)).join(' ');
          if (actual !== expected) differ.push(`${path}\n  en: ${expected}\n  ${code}: ${actual}`);
        }
        assert.deepEqual(differ, []);
      });
    }
  });
}
