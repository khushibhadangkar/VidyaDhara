from typing import Dict, Any
import os
import httpx
from datetime import datetime, timezone
import uuid
from .base import IIgotService
from fastapi import HTTPException

def build_error_envelope(status_code: str, error_msg: str) -> Dict[str, Any]:
    return {
        "id": "api.igot.live",
        "ver": "1.0",
        "ts": datetime.now(timezone.utc).isoformat(),
        "params": {
            "resmsgid": str(uuid.uuid4()),
            "msgid": str(uuid.uuid4()),
            "status": "failed",
            "err": status_code,
            "errmsg": error_msg
        },
        "responseCode": status_code,
        "result": {}
    }

class LiveIgotService(IIgotService):
    def __init__(self):
        self.api_url = os.getenv("IGOT_API_URL", "https://karmayogi.nic.in/api")
        self.api_key = os.getenv("IGOT_API_KEY")
        self.bearer_token = os.getenv("IGOT_BEARER_TOKEN")
        
        self.client = httpx.Client(timeout=10.0)
    
    def _get_headers(self) -> Dict[str, str]:
        if not self.api_key or not self.bearer_token:
            raise ValueError("iGOT credentials missing")
        return {
            "Authorization": f"Bearer {self.bearer_token}",
            "x-api-key": self.api_key,
            "Content-Type": "application/json"
        }

    def _safe_get(self, endpoint: str) -> Dict[str, Any]:
        try:
            headers = self._get_headers()
            response = self.client.get(f"{self.api_url}{endpoint}", headers=headers)
            response.raise_for_status()
            return response.json()
        except ValueError as e:
            return build_error_envelope("UNAUTHORIZED", str(e))
        except Exception as e:
            return build_error_envelope("SERVICE_UNAVAILABLE", str(e))

    def _safe_post(self, endpoint: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        try:
            headers = self._get_headers()
            response = self.client.post(f"{self.api_url}{endpoint}", json=payload, headers=headers)
            response.raise_for_status()
            return response.json()
        except ValueError as e:
            return build_error_envelope("UNAUTHORIZED", str(e))
        except Exception as e:
            return build_error_envelope("SERVICE_UNAVAILABLE", str(e))

    def get_officer_profile(self, user_id: str) -> Dict[str, Any]:
        # Using verified KB-iGOT user read API structure
        return self._safe_get(f"/user/v1/read/{user_id}")

    def get_competency_framework(self) -> Dict[str, Any]:
        return self._safe_get("/framework/v1/read/igot")

    def search_courses(self, query: str) -> Dict[str, Any]:
        return self._safe_post("/course/v1/search", {"request": {"filters": {"query": query}}})

    def get_course_details(self, course_id: str) -> Dict[str, Any]:
        return self._safe_get(f"/course/v1/read/{course_id}")

    def get_learning_progress(self, user_id: str) -> Dict[str, Any]:
        return self._safe_get(f"/user/v1/learning-progress/{user_id}")

    def get_work_allocation(self, user_id: str) -> Dict[str, Any]:
        return self._safe_get(f"/user/v1/work-allocation/{user_id}")
