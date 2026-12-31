// Tests du site construit : lancer `npm run build` avant.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const lire = (p: string) => readFileSync(`dist/${p}/index.html`, 'utf8');
const noms = (d: string, ext: string) => readdirSync(d).filter((f) => f.endsWith(ext)).map((f) => f.slice(0, -ext.length)).sort();

test('nombre de critères et données appariées', () => {
  for (const [v, n] of [['v1', 41], ['v2', 82]] as const) {
    const fiches = noms(`src/content/docs/${v}`, '.md');
    assert.equal(fiches.length, n);
    assert.deepEqual(noms(`src/content/criteres/${v}`, '.yaml'), fiches);
  }
});
test('codes uniques dans la V2', () => {
  const codes = noms('src/content/criteres/v2', '.yaml').map((f) => readFileSync(`src/content/criteres/v2/${f}.yaml`, 'utf8').split('\n')[0]);
  assert.equal(new Set(codes).size, 82);
});
test('fiche STR-1.04', () => {
  const h = lire('v2/str-1-04');
  for (const t of ['STR-1.04', 'Publié', 'Moyen', 'ODD 5 : Égalité entre les sexes', '/v2/?odd=17', '/v2/#str-1', 'content="Critère STR-1.04 (V2), Stratégie : ', 'ria31/edit/main/src/content/docs/v2/str-1-04.md']) assert.ok(h.includes(t), t);
  assert.equal(h.match(/<h1/g)?.length, 1);
  assert.ok(!h.includes('Travail en cours'));
});
test('fiche anglaise traduite : texte anglais, bandeau de relecture, références gardées', () => {
  const h = lire('en/v2/str-6-03');
  for (const t of ['Draft translation', 'How to test', 'refINRS=ED+6403', 'hreflang="fr"']) assert.ok(h.includes(t), t);
  for (const t of ['not available in your language yet', 'Comment tester']) assert.ok(!h.includes(t), t);
});
test('chaque texte français a une traduction anglaise de même structure', () => {
  const RACINE = 'src/content/docs';
  const textes = ['', 'v1/', 'v2/'].flatMap((d) => readdirSync(`${RACINE}/${d}`).filter((f) => /\.mdx?$/.test(f)).map((f) => d + f));
  assert.ok(textes.length > 130);
  for (const f of textes) {
    const [fr, en] = ['', 'en/'].map((l) => readFileSync(`${RACINE}/${l}${f}`, 'utf8'));
    const niveaux = (s: string) => s.match(/^#+(?= )/gm);
    assert.deepEqual(niveaux(en), niveaux(fr), f);
    if (f.startsWith('v') && f.endsWith('.md')) assert.match(en, /^traduction: "(a-relire|validee)"$/m, f);
  }
});
test('pages anglaises : ni texte français affiché, ni lien vers une page française', () => {
  const pages = readdirSync('dist/en', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('index.html'));
  assert.ok(pages.length > 130);
  for (const f of pages) {
    const h = readFileSync(`dist/en/${f}`, 'utf8');
    assert.ok(!h.includes('not available in your language yet'), f);
    const corps = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    assert.ok(!/lang="fr"/.test(corps), f);
    // Les mentions légales renvoient au texte français, qui prévaut. Le rapport d'écoconception cite les pages mesurées.
    if (!/^(mentions-legales|ecoconception)/.test(f)) assert.deepEqual([...corps.matchAll(/href="(\/(?!en\/)[^"]*)"/g)].map((m) => m[1]), [], f);
  }
});
test('la version publiée ne propose pas de modification', () => assert.ok(!lire('v1/str-1-04').includes('edit/main')));
test('les listes mènent à toutes les fiches', () => {
  for (const [p, n] of [['v1', 41], ['v2', 82], ['en/v1', 41], ['en/v2', 82]] as const) {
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
test('moteurs de recherche : V1 et V2 visibles dans les deux langues', () => {
  for (const p of ['', 'v1', 'v1/str-1-04', 'v2', 'v2/str-1-04', 'methode', 'en', 'en/v2', 'en/v2/str-1-04', 'en/v1', 'en/v1/str-1-04', 'en/methode']) assert.ok(!lire(p).includes('noindex'), p);
});
test('référencement : titres, descriptions, plan du site et données structurées', () => {
  const plan = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>https:\/\/[^/]+\/(.*?)<\/loc>/g)].map((m) => m[1].replace(/\/$/, ''));
  assert.equal(plan.filter((p) => p.startsWith('v1/')).length, 41);
  assert.equal(plan.filter((p) => p.startsWith('v2/')).length, 82);
  assert.equal(readFileSync('dist/sitemap-0.xml', 'utf8').match(/<lastmod>\d{4}-\d\d-\d\d<\/lastmod>/g)?.length, plan.length);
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
test('llms.txt : les 82 critères de la V2, aucune fiche de la V1', () => {
  for (const p of ['', 'en/']) {
    const liens = [...readFileSync(`dist/${p}llms.txt`, 'utf8').matchAll(/isit-europe\.org\/((?:en\/)?v[12])\/[a-z][^/]*\//g)].map((m) => m[1]);
    assert.deepEqual([liens.length, [...new Set(liens)]], [82, [`${p}v2`]]);
  }
});
test('référencement : chaque langue garde ses propres liens et libellés', () => {
  for (const [p, attendus] of [
    ['en/v2/str-1-04', ['"name":"Criteria","item":"https://ref-ia.isit-europe.org/en/v2/"', 'the ethical and responsible AI framework of the INR', '"license":"https://creativecommons.org/licenses/by-sa/4.0/deed.en"']],
    ['v2/str-1-04', ['"name":"Critères","item":"https://ref-ia.isit-europe.org/v2/"', 'référentiel IA éthique et responsable de l', '"license":"https://creativecommons.org/licenses/by-sa/4.0/deed.fr"']],
  ] as const) for (const t of attendus) assert.ok(lire(p).includes(t), `${p} ${t}`);
});
test('mentions légales accessibles depuis chaque type de page', () => {
  for (const p of ['', 'v1', 'v1/str-1-04', 'v2/str-1-04', 'glossaire', 'en']) assert.match(lire(p), /href="(\/en)?\/mentions-legales\/"/, p);
  for (const t of ['848 096 111', 'Directeur de la publication', 'OVH SAS', 'dpo@institutnr.org', 'Base légale', '395 jours', '14 jours']) assert.ok(lire('mentions-legales').includes(t), t);
});
test('les liens vers le glossaire ont une cible', () => {
  for (const l of ['', 'en/']) {
    const cible = lire(`${l}glossaire`);
    let fiches = 0;
    for (const v of ['v1', 'v2']) {
      for (const f of noms(`src/content/docs/${v}`, '.md')) {
        const ancres = [...lire(`${l}${v}/${f}`).matchAll(/href="(?:\/en)?\/glossaire\/#([^"]+)"/g)].map((m) => m[1]);
        if (ancres.length) fiches++;
        for (const a of ancres) assert.ok(cible.includes(`id="${a}"`), `${l}${f} ${a}`);
      }
    }
    assert.ok(fiches > 40, `${l || 'fr'} : ${fiches} fiches liées`);
  }
});
test('FAQ : questions affichées et données structurées identiques', () => {
  const h = lire('faq');
  const donnees = JSON.parse(h.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1]);
  const faq = donnees['@graph'].find((x: any) => x['@type'] === 'FAQPage');
  assert.equal(faq.mainEntity.length, h.match(/<h2 id=/g)!.length - (h.includes('starlight__on-this-page') ? 1 : 0));
  for (const q of faq.mainEntity) assert.ok(q.acceptedAnswer.text.length > 40 && !q.acceptedAnswer.text.includes(']('), q.name);
});
test('documents de référence cités par les critères', () => {
  for (const [p, t] of [['v1/cad-2-01-1', 'eli/reg/2024/1689'], ['v1/ux-1-03-1', 'CNPEN_avis7'], ['v2/frt-2-01', 'accessibilite.numerique.gouv.fr'], ['v2/str-2-01-1', 'eli/reg/2023/2854'], ['v2/bck-5-02', 'ia-cianum-cnil.pdf'], ['v2/str-3-04', 'anssi_essentiels_ia-agentique'], ['v2/bck-5-02', 'reglement-europeen-protection-donnees']]) assert.ok(lire(p).includes(t), p);
});
test('questions de la V2 : 150 caractères au plus', () => {
  for (const f of noms('src/content/docs/v2', '.md')) {
    const titre = readFileSync(`src/content/docs/v2/${f}.md`, 'utf8').match(/^title: "(.*)"$/m)![1];
    assert.ok(titre.replaceAll('\\"', '"').length <= 150, f);
  }
});
test('accueil : dix requêtes au plus', () => {
  const h = lire('');
  const fichiers = new Set([...h.matchAll(/(?:src|href)="(\/[^"]+\.(?:js|css|svg|webp))"/g)].map((m) => m[1]));
  assert.ok(fichiers.size + 3 <= 10, [...fichiers].join(' ')); // + la page, le module de recherche et la mesure d'audience
});
test("rapport d'écoconception : lié en pied de page, outil cité", () => {
  for (const p of ['', 'en/']) {
    assert.ok(lire(p).includes(`href="/${p}ecoconception/"`), p);
    assert.match(lire(`${p}ecoconception`), /nr-analysis-cli<\/em>, version 2\.2\.0/, p);
    assert.ok(!lire(`${p}ecoconception`).includes('/_astro/ec.'), `${p} : un bloc de code ajoute deux requêtes et dépasse le budget`);
  }
});
