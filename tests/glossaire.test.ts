import assert from 'node:assert/strict';
import test from 'node:test';
import { termesPresents } from '../src/lib/glossaire.ts';

const termes = ['NR', 'ODD/ SDG', 'IA Act', 'Open source', 'RSE'].map((text) => ({ text }));
const trouver = (t: string) => termesPresents(t, termes).map((x) => x.text);

test('termes du glossaire dans un texte', () => {
  assert.deepEqual(trouver('RSE/NR et 17 ODDs'), ['NR', 'ODD/ SDG', 'RSE']);
  assert.deepEqual(trouver("l'AI Act et un modèle opensource"), ['IA Act', 'Open source']);
  assert.deepEqual(trouver('INR, adverse, nr'), []);
});
