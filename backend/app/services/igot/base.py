from typing import Protocol, Any, Dict

class IIgotService(Protocol):
    def get_officer_profile(self, user_id: str) -> Dict[str, Any]:
        """Fetch the iGOT profile for a user."""
        ...

    def get_competency_framework(self) -> Dict[str, Any]:
        """Fetch the iGOT competency framework dictionary."""
        ...

    def search_courses(self, query: str) -> Dict[str, Any]:
        """Search iGOT courses."""
        ...

    def get_course_details(self, course_id: str) -> Dict[str, Any]:
        """Fetch details for a specific iGOT course."""
        ...

    def get_learning_progress(self, user_id: str) -> Dict[str, Any]:
        """Fetch learning progress for a user."""
        ...

    def get_work_allocation(self, user_id: str) -> Dict[str, Any]:
        """Fetch work allocation details for a user."""
        ...
