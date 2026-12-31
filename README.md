<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-blanc.svg">
    <img src="https://raw.githubusercontent.com/Institut-du-Numerique-Responsable/.github/main/profile/assets/inr-logo-horizontal-couleur.svg" alt="Institut du Numérique Responsable" width="300">
  </picture>
</p>

🇬🇧 [English version](README.en.md)

# RIA31 : référentiel IA éthique et responsable

L'Institut du Numérique Responsable (INR) et son groupe de travail IA publient le RIA31 sur **[ref-ia.isit-europe.org](https://ref-ia.isit-europe.org)**. Vous concevez, achetez ou évaluez un service d'IA ? Le RIA31 vous donne des critères à vérifier et des tests pour le faire.

- **V2** : 82 critères, ouverts à vos propositions. Le site la présente en premier. Le groupe de travail ne l'a pas encore validée.
- **V1** : 41 critères. Cette version est figée et reste en ligne pour l'historique.

## Collaborer

Le [guide de contribution](https://ref-ia.isit-europe.org/contribuer/) décrit chaque étape. En bref :

| Vous voulez | Faites ceci |
|---|---|
| Corriger une fiche de la V2 | Ouvrez-la sur le site, choisissez « Modifier cette page », puis envoyez une *pull request* |
| Proposer un critère | [Ouvrez une proposition](https://github.com/Institut-du-Numerique-Responsable/ria31/issues/new?template=proposition.yml) |
| Participer sans compte GitHub | Écrivez à gtia (@) institutnr (.) org |

Un membre du groupe de travail relit chaque proposition. Lui seul peut valider un critère.

## Comment le site est produit

1. **Les textes** sont des fichiers Markdown dans ce dépôt. Un fichier YAML porte les données de chaque critère : difficulté, acteurs, thèmes, ODD.
2. **[Astro](https://astro.build) et [Starlight](https://starlight.astro.build)** transforment ces fichiers en pages HTML statiques. Le site n'a ni base de données, ni cookie. Le Matomo de l'INR compte les pages vues et les usages (filtres, boutons, liens sortants, lecture complète), sans cookie (`src/lib/mesure.ts`).
3. **GitHub** construit et teste chaque proposition : champs, liens, titres, redirections des anciennes adresses.
4. **La publication** part vers l'hébergement de l'INR quand un changement arrive sur `main` et que les tests passent. Sinon, la version en ligne reste en place.

La V1 vient des données de l'ancien site et la V2 du classeur du groupe de travail. `scripts/importer.py` a fait cette reprise une seule fois : ne le relancez pas, il écraserait les fiches.

| Dossier | Contenu |
|---|---|
| `src/content/docs/` | Textes des fiches et des pages, en français. L'anglais est dans `en/` |
| `src/content/criteres/` | Données de chaque critère |
| `src/components/`, `src/lib/` | Accueil, filtres, glossaire, références, données pour les moteurs de recherche |
| `tests/` | Contrôles lancés avant chaque publication |
| `docs/` | [Conception](docs/2026-12-22-refonte-ria31-conception.md), [spécifications](docs/specifications.md), [points ouverts de la V2](docs/points-ouverts-v2.md), [points relevés pendant l'import](docs/import-points-a-verifier.md) |

## Écoconception

Budget par page : 100 Ko transférés et 10 requêtes au plus. Nous mesurons le site avec [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), l'outil d'audit de l'INR (RGESN, GR491, Web Sustainability Guidelines).

Le [rapport d'écoconception](src/content/docs/ecoconception.md) donne les résultats, les points restants et la façon de refaire la mesure. Il est publié à l'adresse <https://ref-ia.isit-europe.org/ecoconception/>.

Citation : Institut du Numérique Responsable et contributeurs, *nr-analysis-cli*, version 2.2.0, 2026, licence AGPL-3.0, <https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli>.

## Référencement

Chaque page porte un titre et une description uniques, une adresse canonique, des données schema.org et sa date de mise à jour, tirée de git. Le site publie un plan (`sitemap-index.xml`) et un sommaire pour les moteurs d'IA (`llms.txt` en français, `en/llms.txt` en anglais). Les [spécifications](docs/specifications.md) donnent les règles au point 10, et `tests/contenu.test.ts` les vérifie.

Un critère cite une loi, une norme ou un guide ? Ajoutez le document à `src/lib/references.ts` après avoir ouvert son adresse : les fiches qui le citent l'afficheront.

## Lancer le site en local

Node 22.23.4 ou plus.

```sh
npm ci
npm run dev                    # http://localhost:4321
npm run build && npm test
```

## Publier et revenir en arrière

Le workflow [`publier.yml`](.github/workflows/publier.yml) a besoin de deux secrets GitHub : `OVH_CLE_SSH` et `OVH_COMPTE`. Pour annuler un changement, annulez son commit sur `main` : le site précédent repart en ligne.

Pour publier à la main, créez l'accès SSH avec `scripts/configurer-ssh.sh`, puis :

```sh
CIBLE=inr_guide_IA/html sh scripts/deployer.sh              # essai à blanc
CIBLE=inr_guide_IA/html sh scripts/deployer.sh --appliquer  # envoi réel
```

### La publication échoue avec « Host key verification failed »

Le serveur d'OVH présente une autre clé SSH que celle du fichier [`.github/serveur-ovh`](.github/serveur-ovh). Le workflow refuse alors d'envoyer le site.

1. Relevez l'empreinte présentée : `ssh-keyscan -t ed25519 ssh.cluster127.hosting.ovh.net | ssh-keygen -lf -`.
2. Demandez à OVH de confirmer cette empreinte, par une demande d'assistance dans l'espace client. OVH rejette les courriels envoyés à son support.
3. Remplacez le contenu de `.github/serveur-ovh` par la sortie de `ssh-keyscan`, dans une *pull request* qui donne la source et la date de la confirmation.

Le 29 décembre 2026, l'administrateur du dépôt a accepté la nouvelle clé sans cette confirmation (#18) : deux réseaux voyaient la même empreinte, `SHA256:E1y0T3c0QFW5CArGdANNbJSP6R695tT7PA/vsQ/tE2Y`. La confirmation d'OVH reste à obtenir.

## Contributeurs

[gridboy](https://github.com/gridboy) et le groupe de travail IA de l'INR. La [page des contributeurs](https://ref-ia.isit-europe.org/contributeurs/) remercie les personnes qui ont donné leur accord.

## Licence

© 2026 Institut du Numérique Responsable.

- **Code** : sous licence EUPL, version 1.2 ([texte français](LICENSE.fr.txt), [texte anglais](LICENSE)). Il couvre `src/components/`, `src/lib/`, `src/pages/`, `scripts/`, `tests/` et les fichiers de configuration. Vous pouvez l'utiliser, le modifier et le redistribuer. Si vous diffusez une version modifiée, gardez cette licence, ou une licence compatible de son appendice si vous combinez le code avec une autre œuvre, et donnez accès au code source.
- **Textes et données du référentiel** : sous licence [CC BY-SA 4.0](LICENSE-CONTENUS.txt). Ils se trouvent dans `src/content/` et `docs/`.
- **Logos INR et ISIT, icônes ODD de l'ONU** : exclus de ces deux licences.
