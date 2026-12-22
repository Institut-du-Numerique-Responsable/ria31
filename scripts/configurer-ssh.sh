#!/bin/sh
# Configure l'accès SSH à l'hébergement OVH de l'INR sur ce Mac.
#   sh scripts/configurer-ssh.sh [identifiant]
# Crée une clé réservée à cet usage, ajoute l'alias ovh-cluster127, dépose la clé publique sur le serveur, teste.
# Ne remplace aucune clé et n'enregistre aucun mot de passe : ssh le demande lui-même.
set -eu
ALIAS=ovh-cluster127
SERVEUR=ssh.cluster127.hosting.ovh.net
DOSSIER="$HOME/.ssh"
CLE="$DOSSIER/id_ed25519_ovh_inr"
CONFIG="$DOSSIER/config"
AGENT="$DOSSIER/agent-ovh.sock"

[ "$(uname)" = Darwin ] || { echo "Lancez ce script sur votre Mac, pas dans la session du serveur." >&2; exit 1; }
echo "Compte Mac : $(id -un), dossier : $DOSSIER"

umask 077
mkdir -p "$DOSSIER"
chmod 700 "$DOSSIER"

if [ -f "$CONFIG" ] && grep -qiE "^[[:space:]]*Host[[:space:]](.*[[:space:]])?$ALIAS([[:space:]]|\$)" "$CONFIG"; then
  echo "L'alias $ALIAS existe déjà : configuration conservée."
else
  IDENTIFIANT="${1:-}"
  if [ -z "$IDENTIFIANT" ]; then
    printf "Identifiant SSH OVH (espace client, Hébergements, FTP-SSH) : "
    read -r IDENTIFIANT
  fi
  case "$IDENTIFIANT" in ''|*[!A-Za-z0-9._-]*) echo "Identifiant invalide." >&2; exit 1 ;; esac
  if [ ! -f "$CLE" ]; then
    echo "Création de la clé. Choisissez une phrase secrète : elle sera redemandée après un redémarrage du Mac."
    ssh-keygen -t ed25519 -f "$CLE" -C "$ALIAS"
  fi
  if [ -f "$CONFIG" ]; then
    cp -p "$CONFIG" "$CONFIG.sauvegarde-$(date +%Y%m%d-%H%M%S)"
    printf '\n' >> "$CONFIG"
  fi
  cat >> "$CONFIG" <<FIN
Host $ALIAS
  HostName $SERVEUR
  User $IDENTIFIANT
  IdentityFile $CLE
  IdentitiesOnly yes
  IdentityAgent $AGENT
FIN
  chmod 600 "$CONFIG"
  echo "Alias $ALIAS ajouté."
fi

if [ -f "$CLE" ] && [ -f "$CLE.pub" ]; then
  # Sans agent (terminal ouvert par « su », par exemple), en démarrer un : il retient la clé jusqu'au redémarrage du Mac.
  etat=0; SSH_AUTH_SOCK="$AGENT" ssh-add -l >/dev/null 2>&1 || etat=$?
  if [ "$etat" -eq 2 ]; then
    rm -f "$AGENT"
    ssh-agent -a "$AGENT" >/dev/null
  fi
  if [ "$etat" -ne 0 ]; then
    echo "Phrase secrète de la clé (choisie à sa création) :"
    SSH_AUTH_SOCK="$AGENT" ssh-add "$CLE"
  fi
  grep -qF "IdentityAgent $AGENT" "$CONFIG" || echo "Ajoutez « IdentityAgent $AGENT » sous Host $ALIAS dans $CONFIG."
  if ! nc -z -G 8 "$SERVEUR" 22 2>/dev/null; then
    echo "$SERVEUR ne répond pas sur le port 22. Attendez avant de réessayer : plusieurs refus peuvent bloquer votre adresse." >&2
    exit 1
  fi
  if ! ssh -o BatchMode=yes -o StrictHostKeyChecking=yes -o ConnectTimeout=15 "$ALIAS" true 2>/dev/null; then
    echo "Dépôt de la clé publique. Première connexion : comparez l'empreinte affichée avec celle de votre autre terminal,"
    echo "puis tapez le mot de passe SSH OVH."
    ssh-copy-id -o NumberOfPasswordPrompts=1 -i "$CLE.pub" "$ALIAS"
  fi
fi

echo "Test sans mot de passe :"
if ssh -o BatchMode=yes -o ConnectTimeout=15 "$ALIAS" 'pwd; ls -d */'; then
  echo "Accès prêt : $ALIAS"
else
  echo "Échec du test. Vérifiez l'identifiant et que SSH est activé dans l'espace client OVH." >&2
  exit 1
fi
