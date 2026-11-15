from uuid import uuid4

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter(prefix="/tickets", tags=["tickets"])
DB: dict[str, dict] = {}  # TODO: PostgreSQL


class TicketIn(BaseModel):
    title: str
    description: str = ""
    assignee: str | None = None


@router.get("")
def list_tickets():
    return list(DB.values())


@router.post("", status_code=201)
def create_ticket(t: TicketIn):
    tid = str(uuid4())
    DB[tid] = {"id": tid, "status": "open", **t.model_dump()}
    return DB[tid]


@router.get("/{tid}")
def get_ticket(tid: str):
    if tid not in DB:
        raise HTTPException(404, "Ticket introuvable")
    return DB[tid]
