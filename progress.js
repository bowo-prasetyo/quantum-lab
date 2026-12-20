// The learner's prediction tally. Nothing is ever sent anywhere.
//
// Session-only by default: the tally lives in sessionStorage, so it survives
// moving between pages and reloading, and is gone when the tab is closed. The
// learner may opt in to remembering it in this browser on this device
// (localStorage). Two safeguards go with that choice, as in Physica, the
// sister app: whenever remembering is on, the lesson list shows a "Forget
// progress on this device" control and a note that on a shared or school
// device the next person will see the tally. See docs/FAMILY.md.
//
// Learners whose tally was saved before this choice existed keep it: if a
// remembered tally is found and the learner has never chosen, remembering
// counts as on (and the Forget control and note show), so nothing is lost
// without the learner deciding.
//
// If storage is unavailable (private mode, blocked site data) the lessons
// still work; the tally just isn't kept.

const KEY = 'quantum-lab-predictions';
// The option picked first in each lesson, so a revisit can show it.
// Separate from KEY, whose { id: true | false } shape older visits saved.
const CHOICES_KEY = 'quantum-lab-prediction-choices';
// The learner's choice: 'true' to remember on this device, 'false' not to.
// Absent means they have never chosen.
const REMEMBER_KEY = 'glass-qubit-remember-progress';

function store(name) {
  try {
    return globalThis[name] ?? null;
  } catch {
    return null;
  }
}

const local = () => store('localStorage');
const session = () => store('sessionStorage');

function get(storage, key) {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function set(storage, key, value) {
  try {
    storage?.setItem(key, value);
  } catch {
    // Storage unavailable or full: keep going without saving
  }
}

function remove(storage, key) {
  try {
    storage?.removeItem(key);
  } catch {
    // ignore
  }
}

/** Whether the tally is remembered in this browser on this device. */
export function isRememberingProgress() {
  const choice = get(local(), REMEMBER_KEY);
  if (choice !== null) return choice === 'true';
  // Never chosen: a tally saved before the choice existed counts as remembered
  return get(local(), KEY) !== null || get(local(), CHOICES_KEY) !== null;
}

// Where the tally is kept now
const current = () => (isRememberingProgress() ? local() : session());

function read(key = KEY) {
  try {
    const data = JSON.parse(get(current(), key) || '{}');
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

/** { lessonId: true | false } — whether the first prediction was right. */
export function loadPredictions() {
  return read();
}

/**
 * The option index picked first in a lesson, or null if not known (not
 * answered yet, or answered before the choice was kept).
 */
export function firstChoice(lessonId) {
  const choice = read(CHOICES_KEY)[lessonId];
  return Number.isInteger(choice) ? choice : null;
}

/**
 * Records which option the learner picked first in a lesson, as soon as
 * they pick it, without saying whether it was right: that is recorded only
 * once the lesson's evidence is in (recordPrediction), so neither the lesson
 * nor the tally gives the answer away before the learner has tried it.
 * Later answers (practice) don't change it.
 */
export function recordChoice(lessonId, choice) {
  if (!Number.isInteger(choice)) return;
  const choices = read(CHOICES_KEY);
  if (lessonId in choices || lessonId in read()) return;
  choices[lessonId] = choice;
  set(current(), CHOICES_KEY, JSON.stringify(choices));
}

/**
 * Records the first prediction for a lesson: whether it was right and
 * which option it was. Called once the lesson's evidence is in. Later
 * answers (practice) don't change it.
 */
export function recordPrediction(lessonId, correct, choice) {
  const data = read();
  if (lessonId in data) return data;
  data[lessonId] = correct;
  const choices = read(CHOICES_KEY);
  if (Number.isInteger(choice)) choices[lessonId] = choice;
  const storage = current();
  set(storage, KEY, JSON.stringify(data));
  set(storage, CHOICES_KEY, JSON.stringify(choices));
  return data;
}

/** Clears the tally (Start over). Remembering stays as the learner chose. */
export function clearPredictions() {
  for (const storage of [local(), session()]) {
    remove(storage, KEY);
    remove(storage, CHOICES_KEY);
  }
}

/**
 * Turns remembering on or off. The tally so far moves with the choice:
 * turning it on saves this session's tally on the device; turning it off
 * keeps it for this session only and deletes it from the device.
 */
export function setRememberingProgress(enabled) {
  const from = current();
  const to = enabled ? local() : session();
  if (from !== to) {
    for (const key of [KEY, CHOICES_KEY]) {
      const value = get(from, key);
      if (value !== null) set(to, key, value);
      remove(from, key);
    }
  }
  set(local(), REMEMBER_KEY, enabled ? 'true' : 'false');
}

/**
 * Forget progress on this device: the remembered tally, this session's tally
 * and the choice to remember. The next visit starts afresh, session-only.
 */
export function forgetProgressOnThisDevice() {
  clearPredictions();
  set(local(), REMEMBER_KEY, 'false');
}
