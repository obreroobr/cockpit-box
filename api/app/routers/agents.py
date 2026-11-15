from uuid import uuid4

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/agents", tags=["agents"])
DB: dict[str, dict] = {}  # TODO: PostgreSQL


class AgentIn(BaseModel):
    name: str
    model: str = "default"
    tools: list[str] = []


@router.get("")
def list_agents():
    return list(DB.values())


@router.post("", status_code=201)
def register_agent(a: AgentIn):
    aid = str(uuid4())
    DB[aid] = {"id": aid, "status": "idle", **a.model_dump()}
    return DB[aid]


@router.post("/{aid}/heartbeat")
def heartbeat(aid: str):
    if aid not in DB:
        raise HTTPException(404, "Agent introuvable")
    return {"ok": True}
