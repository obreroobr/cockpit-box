from fastapi import APIRouter

router = APIRouter(tags=["acces"])


@router.post("/auth/login")
def login():
    # TODO: comptes locaux (argon2) + JWT
    return {"detail": "non implémenté"}


@router.get("/users")
def list_users():
    # TODO: RBAC
    return []


@router.get("/audit")
def audit():
    return []
