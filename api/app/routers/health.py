from fastapi import APIRouter

router = APIRouter(tags=["sante"])


@router.get("/health")
def health():
    return {"status": "ok"}


@router.get("/ready")
def ready():
    # TODO: vérifier DB et Redis
    return {"status": "ready"}
