from uuid import uuid4

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/kb", tags=["kb"])
DB: dict[str, dict] = {}  # TODO: PostgreSQL + pgvector


class ArticleIn(BaseModel):
    title: str
    body: str
    tags: list[str] = []


@router.get("/articles")
def list_articles():
    return list(DB.values())


@router.post("/articles", status_code=201)
def create_article(a: ArticleIn):
    aid = str(uuid4())
    DB[aid] = {"id": aid, **a.model_dump()}
    return DB[aid]


@router.get("/search")
def search(q: str):
    q = q.lower()
    return [a for a in DB.values() if q in a["title"].lower() or q in a["body"].lower()]
