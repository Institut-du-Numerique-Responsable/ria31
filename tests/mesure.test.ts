import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SITE_MATOMO, scriptMesure } from '../src/lib/mesure.ts';

type Rappel = (e: { target: unknown }) => void;
const lien = (href: string, { classe = '', texte = '', dans = '' } = {}) => {
  const a = { href, textContent: texte, classList: { contains: (c: string) => c === classe }, closest: (s: string): unknown => (s.startsWith('a[href]') || s === dans ? a : null) };
  return a;
};
const casse = (name: string, value: string, checked = true) => ({ name, value, checked, closest: (s: string) => (s === 'ria-liste' ? {} : null) });

/** Exécute le script dans un faux navigateur et renvoie les adresses appelées. */
function visiter({ dnt = '0', gpc = false, refus = null as string | null, hote = 'ref-ia.isit-europe.org', recherche = '', canonique = '/v2/', coches = [] as unknown[], agir = (_: Record<string, Rappel>) => {} } = {}) {
  const appels: URL[] = [];
  const ecoutes: Record<string, Rappel> = {};
  let vu: (x: { isIntersecting: boolean }[], o: { disconnect(): void }) => void = () => {};
  class Observateur { constructor(f: typeof vu) { vu = f; } observe() { ecoutes.bas = () => vu([{ isIntersecting: true }], { disconnect() {} }); } }
  new Function('navigator', 'location', 'localStorage', 'document', 'addEventListener', 'fetch', 'window', 'IntersectionObserver', 'setTimeout', scriptMesure(99))(
    { doNotTrack: dnt, globalPrivacyControl: gpc },
    { hostname: hote, host: hote, origin: `https://${hote}`, pathname: '/v2/', search: recherche },
    { getItem: () => refus },
    {
      title: 'V2 & co', referrer: 'https://exemple.org/page?courriel=a',
      querySelector: (s: string) => (s === 'footer' ? {} : { href: `https://${hote}${canonique}` }),
      querySelectorAll: () => coches,
      addEventListener: (t: string, f: Rappel) => { ecoutes[t] = f; },
    },
    (_: string, f: () => void) => f(),
    (u: string) => { appels.push(new URL(u)); return Promise.resolve(); },
    { IntersectionObserver: Observateur }, Observateur, (f: () => void) => f(),
  );
  agir(ecoutes);
  return appels;
}
const evenement = (u: URL) => ['e_c', 'e_a', 'e_n'].map((c) => u.searchParams.get(c));

test('mesure : un seul appel par page vue, sans paramètre personnel', () => {
  const [u, ...reste] = visiter();
  assert.equal(reste.length, 0);
  assert.equal(u.origin + u.pathname, 'https://analytic.institutnr.org:8443/matomo.php');
  const p = Object.fromEntries(u.searchParams);
  assert.deepEqual([p.idsite, p.rec, p.action_name, p.url, p.urlref], ['99', '1', 'V2 & co', 'https://ref-ia.isit-europe.org/v2/', 'https://exemple.org/page']);
});
test('mesure : rien après un refus, avec DNT ou GPC, ni hors du site public', () => {
  for (const cas of [{ refus: 'non' }, { dnt: '1' }, { gpc: true }, { hote: 'localhost' }]) assert.equal(visiter(cas).length, 0, JSON.stringify(cas));
});
test('mesure : garde la campagne, jamais les autres paramètres', () => {
  const [u] = visiter({ recherche: '?utm_source=lettre&mtm_campaign=ria&courriel=a&acteur=po' });
  assert.equal(u.searchParams.get('url'), 'https://ref-ia.isit-europe.org/v2/?utm_source=lettre&mtm_campaign=ria');
});
test('mesure : signale une page introuvable', () => {
  assert.equal(visiter({ canonique: '/404/' })[0].searchParams.get('action_name'), '404/URL = /v2//From = https://exemple.org/page');
});
test('mesure : filtres, boutons, recherche, liens sortants et lecture complète', () => {
  const appels = visiter({
    coches: [casse('acteur', 'po')],
    agir: (e) => {
      e.change({ target: casse('odd', '13') });
      e.change({ target: casse('odd', '13', false) });
      e.click({ target: lien('https://github.com/x?y=1', { classe: 'ria-bouton', texte: ' Modifier cette page ' }) });
      e.click({ target: lien('https://ref-ia.isit-europe.org/faq/?q=secret', { dans: 'site-search' }) });
      e.click({ target: lien('https://institutnr.org/?a=1') });
      e.click({ target: lien('https://ref-ia.isit-europe.org/faq/') });
      e.click({ target: lien('mailto:a@exemple.org') });
      e.bas({ target: null });
    },
  }).slice(1);
  assert.deepEqual(appels.filter((u) => !u.searchParams.has('link')).map(evenement), [
    ['Filtre', 'acteur', 'po'], ['Filtre', 'odd', '13'], ['Bouton', 'Modifier cette page', 'https://github.com/x'],
    ['Recherche', 'Résultat ouvert', '/faq/'], ['Lecture', 'Défilement', '100 %'],
  ]);
  assert.deepEqual(appels.filter((u) => u.searchParams.has('link')).map((u) => u.searchParams.get('link')), ['https://institutnr.org/']);
});
test('mesure : présente si le numéro de site est rempli, absente sinon', () => {
  for (const p of ['', 'v1/str-1-04/', 'v2/str-1-04/', 'en/']) {
    assert.equal(readFileSync(`dist/${p}index.html`, 'utf8').includes('matomo.php'), SITE_MATOMO !== null, p);
  }
});
