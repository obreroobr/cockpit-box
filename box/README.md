# Image Box (Rocky Linux 10 + K3S + Cockpit)

Image Docker basée sur `rockylinux/rockylinux:10`, qui embarque :

- **systemd** (PID 1) ;
- **Cockpit** natif (port 9090) avec le module `cockpit-module/` ;
- **K3S** (serveur unique, Traefik inclus) ;
- les manifests Kubernetes de la stack (`box/k8s/`) : front, api, worker, PostgreSQL, Redis.

## Construire

```bash
./box/build.sh
```

Le script construit les images `api` et `front`, les exporte dans `box/images/`
(import hors ligne dans K3S), puis construit `cockpit-box-os:latest`.

## Lancer en local

```bash
cd box
docker compose up -d
docker exec cockpit-box-os kubectl get pods -A   # suivre le déploiement
```

- Application : http://localhost:8080
- Cockpit : https://localhost:9090 (certificat auto-signé)
- Créer un utilisateur pour Cockpit :
  `docker exec -it cockpit-box-os bash -c 'useradd -m admin && passwd admin && usermod -aG wheel admin'`

## Notes importantes

- Le conteneur doit être **privilégié** : K3S a besoin de cgroups, de modules noyau et de systemd.
  Sur Docker Desktop (macOS) cela fonctionne, mais reste un environnement de test.
- Les secrets (PostgreSQL, JWT) sont **générés au premier démarrage** (`box-firstboot.sh`).
- La commande du worker (`box/k8s/worker.yaml`) et les variables d'environnement de l'API
  sont à aligner avec votre `docker-compose.yml` racine si elles diffèrent.
- SELinux : en conteneur, il est désactivé. Pour une installation sur machine ou VM Rocky 10,
  installer aussi `k3s-selinux`.
