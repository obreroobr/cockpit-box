from fastapi import FastAPI

from app.routers import access, agents, health, kb, tickets

app = FastAPI(title="Cockpit Box API", version="0.1.0")

# Sondes (liveness/readiness) à la racine
app.include_router(health.router)
# Même routeur sous /api/v1 pour le front (nginx ne retire pas le préfixe /api)
app.include_router(health.router, prefix="/api/v1")
app.include_router(tickets.router, prefix="/api/v1")
app.include_router(agents.router, prefix="/api/v1")
app.include_router(access.router, prefix="/api/v1")
app.include_router(kb.router, prefix="/api/v1")
