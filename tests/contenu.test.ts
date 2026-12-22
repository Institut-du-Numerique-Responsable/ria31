// Tests du site construit : lancer `npm run build` avant.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const lire = (p: string) => readFileSync(`dist/${p}/index.html`, 'utf8');
const noms = (d: string, ext: string) => readdirSync(d).filter((f) => f.endsWith(ext)).map((f) => f.slice(0, -ext.length)).sort();

test('nombre de critères et données appariées', () => {
  for (const [v, n] of [['v1', 41], ['v2', 77]] as const) {
    const fiches = noms(`src/content/docs/${v}`, '.md');
    assert.equal(fiches.length, n);
    assert.deepEqual(noms(`src/content/criteres/${v}`, '.yaml'), fiches);
  }
});
test('codes uniques dans la V2', () => {
  const codes = noms('src/content/criteres/v2', '.yaml').map((f) => readFileSync(`src/content/criteres/v2/${f}.yaml`, 'utf8').split('\n')[0]);
  assert.equal(new Set(codes).size, 77);
});
test('fiche STR-1.04', () => {
  const h = lire('v2/str-1-04');
  for (const t of ['STR-1.04', 'Brouillon', 'Travail en cours', 'Moyen', 'ODD 5 : Égalité entre les sexes', '/v2/?odd=17', '/v2/#str-1', 'content="Critère STR-1.04, Stratégie : ', 'Écrivez à gtia']) assert.ok(h.includes(t), t);
  assert.equal(h.match(/<h1/g)?.length, 1);
});
test('fiche anglaise non traduite : avertissement, texte français, libellés anglais', () => {
  const h = lire('en/v2/str-1-06');
  for (const t of ['not available in your language yet', 'red team', 'Difficulty']) assert.ok(h.includes(t), t);
});
test('la version publiée ne propose pas de modification', () => assert.ok(!lire('v1/str-1-04').includes('edit/main')));
test('les listes mènent à toutes les fiches', () => {
  for (const [p, n] of [['v1', 41], ['v2', 77], ['en/v2', 77]] as const) {
    const liens = [...lire(p).matchAll(/<li data-valeurs[^>]*>\s*<a href="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(liens).size, n);
    for (const l of liens) assert.ok(existsSync(`dist${l}index.html`), l);
  }
});
test('les liens vers une recommandation ont une cible', () => {
  for (const v of ['v1', 'v2']) {
    const liste = lire(v);
    for (const f of noms(`src/content/docs/${v}`, '.md')) {
      const ancre = lire(`${v}/${f}`).match(new RegExp(`href="/${v}/#([^"]+)"`))?.[1];
      assert.ok(ancre && liste.includes(`id="${ancre}"`), f);
    }
  }
});
test('la méthode ne cite pas les contributeurs', () => assert.ok(!/contributeurs<|Prénom/.test(lire('methode'))));
test('la licence figure sur chaque type de page', () => {
  for (const p of ['', 'en', 'v1', 'v2/str-1-04', 'methode', 'glossaire']) assert.ok(lire(p).includes('rel="license"'), p);
});
test('moteurs de recherche : V1 visible, brouillons et pages non traduites masqués', () => {
  for (const p of ['', 'v1', 'v1/str-1-04', 'methode', 'en']) assert.ok(!lire(p).includes('noindex'), p);
  for (const p of ['v2/str-1-04', 'en/v2/str-1-04', 'en/v1/str-1-04', 'en/methode']) assert.ok(lire(p).includes('noindex'), p);
});
test('aucun lien vers le dépôt privé', () => {
  for (const p of ['', 'v2/str-1-04', 'glossaire']) assert.ok(!lire(p).includes('github.com'), p);
});
test('référencement : titres, descriptions, plan du site et données structurées', () => {
  const plan = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>https:\/\/[^/]+\/(.*?)<\/loc>/g)].map((m) => m[1].replace(/\/$/, ''));
  assert.equal(plan.filter((p) => p.startsWith('v1/')).length, 41);
  const vus = { titre: new Set(), description: new Set() };
  for (const p of plan) {
    const h = lire(p);
    assert.ok(!h.includes('noindex'), p);
    const titre = h.match(/<title>(.*?)<\/title>/)![1];
    const description = h.match(/<meta name="description" content="([^"]*)"/)![1];
    assert.ok(titre.replace(/&[^;]+;/g, "'").length <= 65, titre);
    assert.ok(description.replace(/&[^;]+;/g, "'").length <= 160, description);
    vus.titre.add(titre); vus.description.add(description);
    const donnees = JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
    assert.ok(donnees['@graph'].some((x: any) => x.url === `https://ref-ia.isit-europe.org/${p ? `${p}/` : ''}`), p);
  }
  assert.equal(vus.titre.size, plan.length);
  assert.equal(vus.description.size, plan.length);
});
test('llms.txt : les 41 critères publiés, aucun brouillon', () => {
  const liens = [...readFileSync('dist/llms.txt', 'utf8').matchAll(/\/(v[12])\/[a-z][^/]*\//g)].map((m) => m[1]);
  assert.deepEqual([liens.length, liens.includes('v2')], [41, false]);
});
