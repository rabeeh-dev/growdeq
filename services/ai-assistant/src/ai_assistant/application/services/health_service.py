from datetime import UTC, datetime
from time import monotonic
from typing import Literal, TypedDict


class HealthStatus(TypedDict):
    status: Literal["ok"]
    service: str
    uptime: float
    timestamp: str


class HealthService:
    def __init__(self) -> None:
        self._started_at = monotonic()

    def get_status(self) -> HealthStatus:
        return {
            "status": "ok",
            "service": "ai-assistant",
            "uptime": monotonic() - self._started_at,
            "timestamp": datetime.now(UTC).isoformat().replace(
                "+00:00", "Z"
            ),
        }