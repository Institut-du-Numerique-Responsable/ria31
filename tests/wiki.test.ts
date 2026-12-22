import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { adresseWiki, fichesCitees } from '../src/lib/wiki.ts';

const titres = (t: string) => fichesCitees(t).map((f) => f.titre);

test('wiki : fiches citées dans un texte', () => {
  assert.deepEqual(titres('Les agents d’IA et le RGPD'), ['Agent intelligent', 'Règlement Général sur la Protection des Données']);
  assert.deepEqual(titres('Un fragment, un biaisé'), []);
});
test('wiki : adresse encodée', () => {
  assert.equal(adresseWiki("Données d'entraînement"), "https://fr.wiki.isit-europe.org/nr/Donn%C3%A9es_d'entra%C3%AEnement");
});
test('wiki : liens dans les fiches françaises et le glossaire', () => {
  assert.match(readFileSync('dist/v1/str-1-04/index.html', 'utf8') + readFileSync('dist/v2/str-1-04/index.html', 'utf8'), /Sur le Wiki de l’INR/);
  assert.doesNotMatch(readFileSync('dist/en/v2/str-1-04/index.html', 'utf8'), /fr\.wiki\.isit-europe\.org/);
  assert.match(readFileSync('dist/glossaire/index.html', 'utf8'), /fr\.wiki\.isit-europe\.org\/nr\/Power_Usage_Effectiveness/);
});
