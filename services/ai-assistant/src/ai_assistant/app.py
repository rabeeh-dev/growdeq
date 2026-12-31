from fastapi import FastAPI

from ai_assistant.bootstrap.container import create_container
from ai_assistant.bootstrap.lifespan import lifespan
from ai_assistant.presentation.http.routers.health_router import (
    create_health_router,
)


def create_app() -> FastAPI:
    container = create_container()

    app = FastAPI(
        title="Growdeq AI Assistant Service",
        description="AI Assistant microservice for the Growdeq platform.",
        version="0.1.0",
        lifespan=lifespan,
    )

    health_router = create_health_router(
        container.health_service
    )

    app.include_router(health_router)

    return app