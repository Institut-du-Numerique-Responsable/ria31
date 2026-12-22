import assert from 'node:assert/strict';
import test from 'node:test';
import * as v from '../src/lib/vocabulaire.ts';

test('nombre de valeurs', () => {
  assert.equal(v.FAMILLES.length, 5);
  assert.equal(v.THEMES.length, 7);
  assert.equal(v.ACTEURS.length, 19);
});
test('libellés dans les deux langues', () => {
  assert.equal(v.libelle('difficultes', 'moyen', 'fr'), 'Moyen');
  assert.equal(v.libelle('difficultes', 'moyen', 'en'), 'Medium');
  assert.throws(() => v.libelle('difficultes', 'facile', 'fr'), /facile/);
});
