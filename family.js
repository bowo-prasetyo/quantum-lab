// Glass Qubit's sister apps (docs/FAMILY.md). Plain links: no tracking
// parameters, and no language parameter, since neither app reads one (each
// uses the learner's saved or browser language).

export const SISTER_URLS = {
  physica: 'https://bowo-prasetyo.github.io/physics-lab/',
  quantica: 'https://bowo-prasetyo.github.io/quantum-mechanics/'
};

/**
 * One page of a sister app, for a content bridge (a lesson's `bridge` in
 * lessons.js). Both sisters use hash addresses, such as
 * #/spin/stern-gerlach in Quantica.
 */
export function sisterPageUrl(app, path) {
  return `${SISTER_URLS[app]}#${path}`;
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
