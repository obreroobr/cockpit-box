#!/usr/bin/env bash
# Initialisation au premier démarrage : secrets + attente de K3S + import d'images.
set -euo pipefail

export KUBECONFIG=/etc/rancher/k3s/k3s.yaml
STATE_DIR=/var/lib/box
MANIFESTS=/var/lib/rancher/k3s/server/manifests/box
mkdir -p "$STATE_DIR"

echo "[box] attente de l'API Kubernetes..."
for _ in $(seq 1 120); do
  if k3s kubectl get nodes >/dev/null 2>&1; then break; fi
  sleep 5
done
k3s kubectl wait --for=condition=Ready node --all --timeout=300s

# Import des images applicatives livrées avec la box (mode hors ligne)
shopt -s nullglob
for img in /opt/box/images/*.tar /opt/box/images/*.tar.gz; do
  echo "[box] import de l'image $img"
  k3s ctr images import "$img"
done

# Namespace + secrets générés (jamais écrits dans le dépôt)
k3s kubectl get ns box >/dev/null 2>&1 || k3s kubectl create ns box

if ! k3s kubectl -n box get secret box-secrets >/dev/null 2>&1; then
  echo "[box] génération des secrets"
  PG_PASS="$(openssl rand -hex 24)"
  JWT_SECRET="$(openssl rand -hex 32)"
  k3s kubectl -n box create secret generic box-secrets \
    --from-literal=POSTGRES_USER=cockpit \
    --from-literal=POSTGRES_PASSWORD="$PG_PASS" \
    --from-literal=POSTGRES_DB=cockpit \
    --from-literal=DATABASE_URL="postgresql://cockpit:${PG_PASS}@db:5432/cockpit" \
    --from-literal=JWT_SECRET="$JWT_SECRET"
fi

# Application des manifests (au cas où l'auto-deploy n'aurait pas encore tourné)
k3s kubectl apply -k "$MANIFESTS"

touch "$STATE_DIR/.initialized"
echo "[box] initialisation terminée"
