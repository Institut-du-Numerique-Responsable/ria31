<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-blanc.svg">
    <img src="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-couleur.svg" alt="Institut du Numérique Responsable" width="300">
  </picture>
</p>

🇫🇷 [Lire en français](README.md)

# RIA31: ethical and responsible AI framework

The Institut du Numérique Responsable (INR) and its AI working group publish RIA31 at **[ref-ia.isit-europe.org](https://ref-ia.isit-europe.org)**. Do you design, buy or assess an AI service? RIA31 gives you criteria to check and tests to check them with.

- **V2**: 82 criteria, open to your proposals. The site shows it first. The working group has not approved it yet.
- **V1**: 41 criteria. This version is frozen and stays online for the record.

## Collaborate

The [contribution guide (in French)](https://ref-ia.isit-europe.org/contribuer/) describes each step. In short:

| You want to | Do this |
|---|---|
| Correct a V2 criterion sheet | Open it on the site, choose “Modifier cette page” (edit this page), then send a *pull request* |
| Propose a criterion | [Open a proposal](https://github.com/Institut-du-Numerique-Responsable/ria31/issues/new?template=proposal.yml) |
| Take part without a GitHub account | Write to gtia (@) institutnr (.) org |

A member of the working group reviews each proposal. Only a member of the group can approve a criterion.

## How the site is built

1. **The texts** are Markdown files in this repository. A YAML file holds the data for each criterion: difficulty, roles, themes, SDGs (Sustainable Development Goals).
2. **[Astro](https://astro.build) and [Starlight](https://starlight.astro.build)** turn these files into static HTML pages. The site has no database and no cookies. The INR's Matomo counts page views and usage (filters, buttons, outbound links, full reads), without cookies (`src/lib/mesure.ts`).
3. **GitHub** builds and tests each proposal: fields, links, headings, redirects from old addresses.
4. **Publication** to the INR's hosting starts when a change reaches `main` and the tests pass. Otherwise, the online version stays in place.

V1 comes from the data of the old site and V2 from the working group's workbook. `scripts/importer.py` did this migration once only: do not run it again, it would overwrite the sheets.

| Folder | Content |
|---|---|
| `src/content/docs/` | Texts of the sheets and pages, in French. The English is in `en/` |
| `src/content/criteres/` | Data for each criterion |
| `src/components/`, `src/lib/` | Home page, filters, glossary, references, data for search engines |
| `tests/` | Checks run before each publication |
| `docs/` | In French: [design](docs/2026-12-22-refonte-ria31-conception.md), [specifications](docs/specifications.md), [open points for V2](docs/points-ouverts-v2.md), [points noted during the import](docs/import-points-a-verifier.md) |

## Ecodesign

Budget per page: 100 KB transferred and 10 requests at most. We measure the site with [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), the INR's audit tool (RGESN, GR491, Web Sustainability Guidelines).

The [ecodesign report](src/content/docs/en/ecoconception.md) gives the results, the remaining issues and the way to repeat the measurement. You can read it online at <https://ref-ia.isit-europe.org/en/ecoconception/>.

Citation: Institut du Numérique Responsable and contributors, *nr-analysis-cli*, version 2.2.0, 2026, AGPL-3.0 licence, <https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli>.

## Search engines

Each page has a unique title and description, a canonical address, schema.org data and its update date, taken from git. The site publishes a sitemap (`sitemap-index.xml`) and a summary for AI engines (`llms.txt` in French, `en/llms.txt` in English). Section 10 of the [specifications](docs/specifications.md) gives the rules (in French), and `tests/contenu.test.ts` checks them.

Does a criterion cite a law, a standard or a guide? Open its address, then add the document to `src/lib/references.ts`: the sheets that cite it will show it.

## Run the site locally

Node 22.23.4 or later.

```sh
npm ci
npm run dev                    # http://localhost:4321
npm run build && npm test
```

## Publish and roll back

The [`publier.yml`](.github/workflows/publier.yml) workflow needs two GitHub secrets: `OVH_CLE_SSH` and `OVH_COMPTE`. To undo a change, revert its commit on `main`: the previous site goes back online.

To publish by hand, create the SSH access with `scripts/configurer-ssh.sh`, then:

```sh
CIBLE=inr_guide_IA/html sh scripts/deployer.sh              # dry run
CIBLE=inr_guide_IA/html sh scripts/deployer.sh --appliquer  # actual upload
```

### Publication fails with “Host key verification failed”

The OVH server presents an SSH key that differs from the one in [`.github/serveur-ovh`](.github/serveur-ovh). The workflow then refuses to send the site.

1. Read the fingerprint the server presents: `ssh-keyscan -t ed25519 ssh.cluster127.hosting.ovh.net | ssh-keygen -lf -`.
2. Ask OVH to confirm this fingerprint, through a support request in the customer area. OVH rejects emails sent to its support.
3. Replace the content of `.github/serveur-ovh` with the output of `ssh-keyscan`, in a *pull request* that gives the source and date of the confirmation.

On 29 December 2026, the repository administrator accepted the new key without this confirmation (#18): two networks saw the same fingerprint, `SHA256:E1y0T3c0QFW5CArGdANNbJSP6R695tT7PA/vsQ/tE2Y`. OVH has yet to confirm it.

## Contributors

[gridboy](https://github.com/gridboy) and the INR's AI working group. The [contributors page](https://ref-ia.isit-europe.org/contributeurs/) thanks the people who gave their consent.

## Licence

© 2026 Institut du Numérique Responsable.

- **Code**: under the EUPL licence, version 1.2 ([French text](LICENSE.fr.txt), [English text](LICENSE)). It covers `src/components/`, `src/lib/`, `src/pages/`, `scripts/`, `tests/` and the configuration files. You may use, modify and redistribute it. If you distribute a modified version, keep this licence, or a compatible licence from its appendix if you combine the code with another work, and give access to the source code.
- **Texts and data of the framework**: under the [CC BY-SA 4.0](LICENSE-CONTENUS.txt) licence. They are in `src/content/` and `docs/`.
- **INR and ISIT logos, UN SDG icons**: excluded from both licences.
