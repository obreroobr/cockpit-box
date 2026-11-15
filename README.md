# Cockpit Box

Application conteneurisée, agnostique du matériel (amd64/arm64), profil **org** :
santé, tickets, agents IA, accès, base de connaissances (KB).

## Démarrage rapide

```bash
cp .env.example .env
docker compose up --build
```

- Front : http://localhost:8080
- API : http://localhost:8000/docs

## Structure

- `front/` : React + TypeScript + Vite (servi par Nginx)
- `api/` : FastAPI + worker agents IA
- `deploy/` : Caddyfile, manifests
- `docs/` : architecture
