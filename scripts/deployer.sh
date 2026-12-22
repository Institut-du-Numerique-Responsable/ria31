#!/bin/sh
# Envoie dist/ sur l'hébergement OVH de l'INR.
#   CIBLE=dossier sh scripts/deployer.sh              # essai à blanc, rien n'est modifié
#   CIBLE=dossier sh scripts/deployer.sh --appliquer  # envoi réel
# CIBLE : dossier relatif au compte, réservé au nouveau site. HOTE : alias SSH (défaut ovh-cluster127).
# Le dossier archives/ du serveur n'est jamais modifié ni supprimé.
set -eu
HOTE="${HOTE:-ovh-cluster127}"
: "${CIBLE:?indiquez le dossier du nouveau site, par exemple CIBLE=ria31}"
case "$CIBLE" in ''|.|./|/*|*..*|'~'*|www|www/) echo "CIBLE refusée : $CIBLE" >&2; exit 1 ;; esac
cd "$(dirname "$0")/.."
[ -f dist/index.html ] && [ -f dist/.htaccess ] || { echo "dist/ incomplet : lancez npm run build." >&2; exit 1; }

essai=--dry-run
[ "${1:-}" = "--appliquer" ] && essai=
echo "Vers $HOTE:$CIBLE/ ${essai:+(essai à blanc)}"
# Un dossier qui contient déjà un site PHP est celui de l'ancien site : arrêt.
if ssh "$HOTE" "test -e '$CIBLE/index.php'"; then echo "$CIBLE contient index.php : ancien site ? Arrêt." >&2; exit 1
elif [ $? -ne 1 ]; then echo "Connexion à $HOTE impossible." >&2; exit 1; fi
rsync -rlvz --delete --checksum $essai --exclude='._*' --exclude=/archives/ dist/ "$HOTE:$CIBLE/"
