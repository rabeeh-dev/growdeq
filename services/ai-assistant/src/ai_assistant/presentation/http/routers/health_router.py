from typing import Annotated

from fastapi import APIRouter, Depends

from ai_assistant.application.services.health_service import (
    HealthService,
    HealthStatus,
)


def create_health_router(
    health_service: HealthService,
) -> APIRouter:
    router = APIRouter(tags=["Health"])

    async def get_health_service() -> HealthService:
        return health_service

    @router.get("/health")
    async def get_health(
        service: Annotated[
            HealthService,
            Depends(get_health_service),
        ],
    ) -> HealthStatus:
        return service.get_status()

    return router
