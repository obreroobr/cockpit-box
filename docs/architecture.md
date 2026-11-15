# Architecture

Front (React) + API (FastAPI) + worker agents IA, PostgreSQL, Redis, reverse proxy Caddy.

## Modules

Santé, Tickets, Agents IA, Accès (auth locale + RBAC), KB (plein texte puis pgvector).

## Authentification

Comptes locaux (argon2) + JWT + tokens API. Compatible OIDC pour un futur SSO (Authentik/Keycloak).

## Portabilité

Images multi-architecture (amd64/arm64), aucune dépendance matérielle.
