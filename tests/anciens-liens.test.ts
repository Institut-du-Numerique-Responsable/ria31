import assert from 'node:assert/strict';
import test from 'node:test';
import { nouvelleAdresse } from '../src/lib/anciens-liens.ts';

const fiches = ['str-1-01', 'str-1-03-1', 'str-1-03-1-bis', 'cad-2-01-1'];
const va = (q: string) => nouvelleAdresse(new URLSearchParams(q), fiches);

test('lien vers un critère', () => {
  assert.equal(va('id=STR-1_01&lang=FR'), '/v1/str-1-01/');
  assert.equal(va('id=CAD-2_01-1'), '/v1/cad-2-01-1/');
  assert.equal(va('id=STR-1.03-1&lang=EN'), '/en/v1/str-1-03-1/');
});
test('lien vers une recommandation ou une famille', () => {
  assert.equal(va('famille=STRATEGIE&reco=STR-1&lang=FR'), '/v1/#str-1');
  assert.equal(va('famille=CADRAGE_PROJET'), '/v1/?famille=cadrage');
});
test('lien inconnu : pas de redirection', () => {
  for (const q of ['', 'id=STR-9_99', 'id=//exemple.org', 'famille=x&reco=y']) assert.equal(va(q), undefined);
});
