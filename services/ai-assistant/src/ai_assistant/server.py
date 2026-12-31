import uvicorn

from ai_assistant.app import create_app
from ai_assistant.config.settings import Settings


def main() -> None:
    settings = Settings()

    app = create_app()

    uvicorn.run(
        app,
        host=settings.host,
        port=settings.port,
    )


if __name__ == "__main__":
    main()
