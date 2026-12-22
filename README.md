# RIA31 : référentiel IA éthique et responsable

L'Institut du Numérique Responsable (INR) et son groupe de travail IA publient le site [ref-ia.isit-europe.org](https://ref-ia.isit-europe.org).

**État : en ligne depuis le 22 décembre 2026.** Les critères de la V1 et de la V2 sont importés. Il reste les contributions, les traductions et les exports.

Vous concevez, achetez ou évaluez un service d'IA ? Le RIA31 vous donne des critères à vérifier et des tests pour le faire. Écrivez au groupe de travail pour proposer un changement.

| Document | Contenu |
|---|---|
| [Conception](docs/2026-12-22-refonte-ria31-conception.md) | Raisons, choix et étapes |
| [Spécifications](docs/specifications.md) | Règles, données, pages et contrôles |
| [Plan de la maquette](docs/plans/2026-12-22-maquette.md) | Tâches de la première étape |
| [AGENTS.md](AGENTS.md) | Consignes pour les outils d'IA |

## Lancer le site en local

Node 22.23.4 ou plus.

```sh
npm ci
npm run dev                    # http://localhost:4321
npm run build && npm test
```

## Mettre en ligne

Le workflow `.github/workflows/publier.yml` construit et teste chaque proposition. Quand un changement arrive sur `main`, il publie le site si les tests passent. Il lui faut deux secrets GitHub : `OVH_CLE_SSH` et `OVH_COMPTE`.

Pour publier à la main : hébergement OVH de l'INR, alias SSH `ovh-cluster127`. `sh scripts/configurer-ssh.sh` crée l'accès.

```sh
npm run build && npm test
CIBLE=inr_guide_IA/html sh scripts/deployer.sh              # essai à blanc
CIBLE=inr_guide_IA/html sh scripts/deployer.sh --appliquer  # envoi réel
```

L'ancien site est conservé hors du web dans `~/inr_guide_IA/html_2024`, avec une archive dans `~/archives-ref-ia`. Pour y revenir :

```sh
ssh ovh-cluster127 'cd inr_guide_IA && mv html html_2026 && mv html_2024 html'
```

Le GT doit relire les [points relevés pendant l'import](docs/import-points-a-verifier.md).

Contact : gtia (@) institutnr (.) org

## Licence

Les textes du référentiel sont sous licence [CC BY-SA 4.0](LICENSE-CONTENUS.txt), © Institut du Numérique Responsable. Les logos INR et ISIT et les icônes ODD de l'ONU n'en font pas partie. L'INR doit encore choisir la licence du code.
