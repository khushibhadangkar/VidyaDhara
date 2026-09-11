from typing import Dict, Any
from datetime import datetime, timezone
import uuid
from .base import IIgotService

def build_sunbird_envelope(result: Dict[str, Any]) -> Dict[str, Any]:
    return {
        "id": "api.igot.mock",
        "ver": "1.0",
        "ts": datetime.now(timezone.utc).isoformat(),
        "params": {
            "resmsgid": str(uuid.uuid4()),
            "msgid": str(uuid.uuid4()),
            "status": "successful",
            "err": None,
            "errmsg": None
        },
        "responseCode": "OK",
        "result": result
    }

class MockIgotService(IIgotService):
    def get_officer_profile(self, user_id: str) -> Dict[str, Any]:
        return build_sunbird_envelope({
            "response": {
                "id": user_id,
                "firstName": "Arjun",
                "lastName": "Sharma",
                "profileDetails": {
                    "employmentDetails": {
                        "departmentName": "MoSPI",
                        "designation": "Director",
                        "cadre": "Indian Statistical Service"
                    },
                    "personalDetails": {
                        "primaryEmail": "arjun.sharma@gov.in"
                    }
                }
            }
        })

    def get_competency_framework(self) -> Dict[str, Any]:
        return build_sunbird_envelope({
            "framework": {
                "id": "frm-igot-1",
                "categories": [
                    {"code": "C1", "name": "Statistical Methods", "description": "Core statistical competencies"}
                ]
            }
        })

    def search_courses(self, query: str) -> Dict[str, Any]:
        return build_sunbird_envelope({
            "response": {
                "count": 2,
                "content": [
                    {
                        "identifier": "do_113",
                        "name": "Advanced Time Series Analysis",
                        "description": "Learn time series forecasting.",
                        "status": "Live",
                        "appIcon": "https://igot.karmayogi.gov.in/icon.png"
                    },
                    {
                        "identifier": "do_114",
                        "name": "Data Privacy under DPDP Act",
                        "description": "Understanding the new act.",
                        "status": "Live",
                        "appIcon": "https://igot.karmayogi.gov.in/icon.png"
                    }
                ]
            }
        })

    def get_course_details(self, course_id: str) -> Dict[str, Any]:
        return build_sunbird_envelope({
            "content": {
                "identifier": course_id,
                "name": "Mock Course",
                "description": "Mock course description."
            }
        })

    def get_learning_progress(self, user_id: str) -> Dict[str, Any]:
        return build_sunbird_envelope({
            "courses": [
                {
                    "courseId": "do_113",
                    "status": 2,
                    "completionPercentage": 100
                },
                {
                    "courseId": "do_114",
                    "status": 1,
                    "completionPercentage": 50
                }
            ]
        })

    def get_work_allocation(self, user_id: str) -> Dict[str, Any]:
        return build_sunbird_envelope({
            "allocations": [
                {
                    "id": "wa_1",
                    "role": "Nodal Officer",
                    "activities": ["Data Validation", "Survey Administration"]
                }
            ]
        })
