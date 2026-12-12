// Glass Qubit's sister apps (docs/FAMILY.md). Plain links: no tracking
// parameters, only the learner's language. All three apps read ?lang=
// (FAMILY.md, principle 6), so the other app opens in the language the
// learner is already reading.

/**
 * Instruments, the page that lists all the product owner's apps
 * (docs/FAMILY.md, "How they connect"). Linked once, from the Help page
 * below the sister apps. Plain, with no tracking or query parameters. The
 * page has an address in Indonesian and Japanese too, so the link opens it
 * in the learner's language.
 */
export const INSTRUMENTS_URL = 'https://bowo-prasetyo.github.io/projects/';

// Where Instruments is in each language: a folder under its English address.
// Any other language, the pseudo-locale included, gets the English page.
const INSTRUMENTS_FOLDER = { id: 'id/', ja: 'ja/' };

/** Instruments, in the learner's language. */
export function instrumentsUrl(locale) {
  return INSTRUMENTS_URL + (INSTRUMENTS_FOLDER[locale] ?? '');
}

export const SISTER_URLS = {
  physica: 'https://bowo-prasetyo.github.io/physics-lab/',
  quantica: 'https://bowo-prasetyo.github.io/quantum-mechanics/'
};

/** A sister app's start page, in the learner's language. */
export function sisterUrl(app, locale) {
  return `${SISTER_URLS[app]}?lang=${locale}`;
}

/**
 * One page of a sister app, in the learner's language, for a content bridge
 * (a lesson's `bridge` in lessons.js). Both sisters use hash addresses, such
 * as #/spin/stern-gerlach in Quantica; the language comes before the hash.
 */
export function sisterPageUrl(app, path, locale) {
  return `${sisterUrl(app, locale)}#${path}`;
}

/**
 * The Glass Qubit lessons the sister apps link to, by their address
 * #/lessons/<id>. Renaming one of these lessons breaks a link in another
 * repository: tests/family.test.js checks they all still exist.
 */
export const LINKED_FROM_SISTERS = {
  physica: ['interference'],
  quantica: ['bloch-sphere', 'bell-pair', 'correlation-vs-entanglement']
};
