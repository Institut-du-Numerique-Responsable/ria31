import assert from 'node:assert/strict';
import test from 'node:test';
import { correspond, ecrireFiltres, lireFiltres } from '../src/lib/filtres.ts';

const c = { famille: ['strategie'], theme: ['green-it', 'utilite'], acteur: ['rh'], difficulte: [], statut: ['brouillon'], odd: ['5', '12'] };

test('les valeurs d’un filtre s’additionnent', () => assert.ok(correspond(c, { theme: ['securite', 'utilite'] })));
test('deux filtres se croisent', () => assert.ok(!correspond(c, { theme: ['utilite'], acteur: ['dev'] })));
test('sans filtre, tout correspond', () => assert.ok(correspond(c, {})));
test('un critère sans difficulté sort du filtre difficulté', () => assert.ok(!correspond(c, { difficulte: ['simple'] })));
test('une valeur inconnue est ignorée', () => assert.deepEqual(lireFiltres(new URLSearchParams('theme=inconnu&x=1')), {}));
test('filtre ODD', () => assert.ok(correspond(c, { odd: ['12'] }) && !correspond(c, { odd: ['1'] })));
test('lecture après écriture', () => {
  const f = { theme: ['green-it', 'utilite'], acteur: ['rh'] };
  assert.deepEqual(lireFiltres(ecrireFiltres(f)), f);
});
