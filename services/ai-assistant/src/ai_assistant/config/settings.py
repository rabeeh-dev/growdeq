from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        str_strip_whitespace=True,
    )

    app_env: Literal["development", "test", "production"] = "development"

    host: str = Field(
        default="127.0.0.1",
        min_length=1,
    )

    port: int = Field(
        default=8001,
        ge=1,
        le=65535,
    )
