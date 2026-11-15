#!/usr/bin/env bash
# Construit les images applicatives, les exporte, puis construit l'image Box.
set -euo pipefail
cd "$(dirname "$0")/.."

mkdir -p box/images
docker build -t cockpit-box-api:latest   ./api
docker build -t cockpit-box-front:latest ./front
docker save cockpit-box-api:latest   -o box/images/api.tar
docker save cockpit-box-front:latest -o box/images/front.tar
# Images tierces (hors ligne)
for i in postgres:16-alpine redis:7-alpine; do
  docker pull "$i"
  docker save "$i" -o "box/images/$(echo "$i" | tr '/:' '__').tar"
done

docker build -f box/Dockerfile -t cockpit-box-os:latest .
