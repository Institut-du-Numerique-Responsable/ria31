import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { SITE_MATOMO, scriptMesure } from '../src/lib/mesure.ts';

/** Exécute le script dans un faux navigateur et renvoie les adresses appelées. */
function visiter({ dnt = '0', gpc = false, refus = null as string | null, hote = 'ref-ia.isit-europe.org' } = {}) {
  const appels: URL[] = [];
  new Function('navigator', 'location', 'localStorage', 'document', 'addEventListener', 'fetch', scriptMesure(99))(
    { doNotTrack: dnt, globalPrivacyControl: gpc },
    { hostname: hote, origin: `https://${hote}`, pathname: '/v2/' },
    { getItem: () => refus },
    { title: 'V2 & co', referrer: 'https://exemple.org/page?courriel=a' },
    (_: string, f: () => void) => f(),
    (u: string) => { appels.push(new URL(u)); return Promise.resolve(); },
  );
  return appels;
}

test('mesure : un seul appel, sans paramètre personnel', () => {
  const [u, ...reste] = visiter();
  assert.equal(reste.length, 0);
  assert.equal(u.origin + u.pathname, 'https://analytic.institutnr.org:8443/matomo.php');
  const p = Object.fromEntries(u.searchParams);
  assert.deepEqual([p.idsite, p.rec, p.action_name, p.url, p.urlref], ['99', '1', 'V2 & co', 'https://ref-ia.isit-europe.org/v2/', 'https://exemple.org/page']);
});
test('mesure : rien après un refus, avec DNT ou GPC, ni hors du site public', () => {
  for (const cas of [{ refus: 'non' }, { dnt: '1' }, { gpc: true }, { hote: 'localhost' }]) assert.equal(visiter(cas).length, 0, JSON.stringify(cas));
});
test('mesure : présente si le numéro de site est rempli, absente sinon', () => {
  for (const p of ['', 'v1/str-1-04/', 'v2/str-1-04/', 'en/']) {
    assert.equal(readFileSync(`dist/${p}index.html`, 'utf8').includes('matomo.php'), SITE_MATOMO !== null, p);
  }
});
