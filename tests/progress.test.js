// The prediction tally (progress.js): session-only by default, remembered on
// this device only when the learner opts in, and forgotten on request. The
// same privacy rule as Physica, the sister app (docs/FAMILY.md).
// Run with: npm test

import { test, describe, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// A minimal Web Storage, enough for progress.js
class MemoryStorage {
  #items = new Map();
  getItem(key) { return this.#items.has(key) ? this.#items.get(key) : null; }
  setItem(key, value) { this.#items.set(key, String(value)); }
  removeItem(key) { this.#items.delete(key); }
  get length() { return this.#items.size; }
}

const {
  loadPredictions, recordChoice, recordPrediction, firstChoice, clearPredictions,
  isRememberingProgress, setRememberingProgress, forgetProgressOnThisDevice
} = await import('../progress.js');

beforeEach(() => {
  globalThis.localStorage = new MemoryStorage();
  globalThis.sessionStorage = new MemoryStorage();
});

describe('prediction tally', () => {
  test('is session-only by default: nothing is written to the device', () => {
    assert.equal(isRememberingProgress(), false);
    recordPrediction('bit-flip', true, 1);
    assert.deepEqual(loadPredictions(), { 'bit-flip': true });
    assert.equal(firstChoice('bit-flip'), 1);
    assert.equal(localStorage.length, 0);
  });

  test('keeps the first prediction: later answers do not change it', () => {
    recordPrediction('bit-flip', false, 0);
    recordPrediction('bit-flip', true, 1);
    assert.deepEqual(loadPredictions(), { 'bit-flip': false });
    assert.equal(firstChoice('bit-flip'), 0);
  });

  test('keeps the choice before the evidence, without saying whether it was right', () => {
    recordChoice('bit-flip', 0);
    assert.equal(firstChoice('bit-flip'), 0);
    assert.deepEqual(loadPredictions(), {}, 'no right or wrong yet, so the tally shows nothing');
    // A second pick (practice) doesn't replace it
    recordChoice('bit-flip', 1);
    assert.equal(firstChoice('bit-flip'), 0);
    // Once the evidence is in, the first choice is recorded as right or wrong
    recordPrediction('bit-flip', false, firstChoice('bit-flip'));
    assert.deepEqual(loadPredictions(), { 'bit-flip': false });
    assert.equal(localStorage.length, 0, 'still session-only');
  });

  test('keeps no choice for a lesson whose prediction is already recorded', () => {
    recordPrediction('bit-flip', true);
    recordChoice('bit-flip', 0);
    assert.equal(firstChoice('bit-flip'), null);
  });

  test('opting in moves this session’s tally onto the device', () => {
    recordPrediction('bit-flip', true, 1);
    setRememberingProgress(true);
    assert.equal(isRememberingProgress(), true);
    assert.equal(sessionStorage.getItem('quantum-lab-predictions'), null);
    assert.deepEqual(JSON.parse(localStorage.getItem('quantum-lab-predictions')), { 'bit-flip': true });
    recordPrediction('superposition', false, 2);
    assert.deepEqual(loadPredictions(), { 'bit-flip': true, superposition: false });
  });

  test('opting out deletes it from the device but keeps it for this session', () => {
    setRememberingProgress(true);
    recordPrediction('bit-flip', true, 1);
    setRememberingProgress(false);
    assert.equal(isRememberingProgress(), false);
    assert.equal(localStorage.getItem('quantum-lab-predictions'), null);
    assert.equal(localStorage.getItem('quantum-lab-prediction-choices'), null);
    assert.deepEqual(loadPredictions(), { 'bit-flip': true });
  });

  test('forget progress clears everything and turns remembering off', () => {
    setRememberingProgress(true);
    recordPrediction('bit-flip', true, 1);
    forgetProgressOnThisDevice();
    assert.equal(isRememberingProgress(), false);
    assert.deepEqual(loadPredictions(), {});
    assert.equal(firstChoice('bit-flip'), null);
    assert.equal(localStorage.getItem('quantum-lab-predictions'), null);
  });

  test('Start over clears the tally but keeps the learner’s choice', () => {
    setRememberingProgress(true);
    recordPrediction('bit-flip', true, 1);
    clearPredictions();
    assert.deepEqual(loadPredictions(), {});
    assert.equal(isRememberingProgress(), true);
  });

  test('a tally saved before the choice existed is kept, as remembered', () => {
    localStorage.setItem('quantum-lab-predictions', JSON.stringify({ ghz: true }));
    assert.equal(isRememberingProgress(), true);
    assert.deepEqual(loadPredictions(), { ghz: true });
    // Once the learner has chosen, their choice wins
    setRememberingProgress(false);
    assert.equal(isRememberingProgress(), false);
    assert.deepEqual(loadPredictions(), { ghz: true });
    assert.equal(localStorage.getItem('quantum-lab-predictions'), null);
  });

  test('works without storage (private mode, blocked site data)', () => {
    delete globalThis.localStorage;
    delete globalThis.sessionStorage;
    assert.doesNotThrow(() => recordPrediction('bit-flip', true, 1));
    assert.deepEqual(loadPredictions(), {});
    assert.doesNotThrow(() => setRememberingProgress(true));
    assert.doesNotThrow(() => forgetProgressOnThisDevice());
  });

  test('ignores malformed saved data', () => {
    sessionStorage.setItem('quantum-lab-predictions', '[1,2');
    assert.deepEqual(loadPredictions(), {});
    sessionStorage.setItem('quantum-lab-predictions', '[1,2]');
    assert.deepEqual(loadPredictions(), {});
  });
});
