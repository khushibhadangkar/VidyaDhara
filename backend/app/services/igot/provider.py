import os
from .base import IIgotService
from .mock_service import MockIgotService
from .live_service import LiveIgotService

_mock_service = MockIgotService()
_live_service = LiveIgotService()

def get_igot_service() -> IIgotService:
    """Dependency provider for the iGOT service adapter."""
    mode = os.getenv("IGOT_MODE", "mock").lower()
    if mode == "live":
        return _live_service
    return _mock_service
