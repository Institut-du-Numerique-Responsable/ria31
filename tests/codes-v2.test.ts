import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const fiches = (v: string) => readdirSync(`src/content/criteres/${v}`).filter((f) => f.endsWith('.yaml')).map((f) => f.slice(0, -5));
const v1 = fiches('v1');
const origines = new Map(fiches('v2').map((f) => {
  const ligne = readFileSync(`src/content/criteres/v2/${f}.yaml`, 'utf8').match(/^issu_de_v1: (\[.*\])$/m);
  return [f, ligne ? (JSON.parse(ligne[1]) as string[]) : []];
}));

test('un numéro de la V1 garde son sens dans la V2', () => {
  for (const [f, o] of origines) if (v1.includes(f)) assert.ok(o.includes(f), f);
});
test('chaque critère de la V1 a une suite dans la V2', () => {
  const repris = new Set([...origines.values()].flat());
  assert.deepEqual([...repris].filter((f) => !v1.includes(f)), []);
  assert.deepEqual(v1.filter((f) => !repris.has(f)), []);
});
test('le code correspond au nom du fichier', () => {
  for (const f of origines.keys()) {
    const code = readFileSync(`src/content/criteres/v2/${f}.yaml`, 'utf8').match(/^code: "(.*)"$/m)![1];
    assert.equal(code.toLowerCase().replaceAll('.', '-'), f);
  }
});
test('échange des numéros : le contenu a suivi', () => {
  for (const [f, mot] of [['cad-3-01-2', 'réduire les impacts'], ['cad-3-01-3', 'limites à ne pas dépasser'], ['str-1-05-2', 'son but et ses règles'], ['str-1-05-3', 'référents']]) {
    assert.ok(readFileSync(`src/content/docs/v2/${f}.md`, 'utf8').split('\n')[1].includes(mot), f);
  }
  assert.ok(readFileSync('dist/v2/str-1-03-4/index.html', 'utf8').includes('href="/v1/str-1-03-1-bis/"'));
});
test('chaque fiche a son propre test', () => {
  const groupes = new Map<string, string[]>();
  for (const f of origines.keys()) {
    const essai = readFileSync(`src/content/docs/v2/${f}.md`, 'utf8').match(/^## Comment tester\n\n([\s\S]*?)(?=\n## |$(?![\s\S]))/m)?.[1].trim();
    if (essai) groupes.set(essai, [...(groupes.get(essai) ?? []), f]);
  }
  const doublons = [...groupes.values()].filter((g) => g.length > 1);
  assert.deepEqual(doublons, []);
});
test('les fiches fusionnées ne reviennent pas', () => {
  for (const f of ['str-1-02-3', 'str-1-02-4']) {
    assert.ok(!origines.has(f), f);
    assert.ok(readFileSync('dist/.htaccess', 'utf8').includes(`v2/${f}/?$`), f);
  }
});
