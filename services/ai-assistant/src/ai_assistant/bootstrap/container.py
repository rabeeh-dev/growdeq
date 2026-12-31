from dataclasses import dataclass

from ai_assistant.application.services.health_service import (
    HealthService,
)


@dataclass(frozen=True, slots=True)
class Container:
    health_service: HealthService


def create_container() -> Container:
    health_service = HealthService()

    return Container(
        health_service=health_service,
    )
