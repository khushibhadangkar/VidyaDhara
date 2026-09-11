"""Real-world mission scenarios."""

from typing import Any
from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services import ai_client

router = APIRouter(prefix="/missions", tags=["Missions"])


class MissionSubmitRequest(BaseModel):
    user_id: str = "user-001"
    decisions: list[dict[str, Any]]
    free_text_answers: dict[str, str] = Field(default_factory=dict)


@router.get("")
def list_missions(user_id: str = "user-001"):
    return {"missions": ai_client.list_missions(user_id)}


@router.get("/{mission_id}")
def get_mission(mission_id: str):
    return ai_client.get_mission(mission_id)


@router.post("/{mission_id}/submit")
def submit_mission_route(mission_id: str, body: MissionSubmitRequest):
    return ai_client.submit_mission(mission_id, body.model_dump())
