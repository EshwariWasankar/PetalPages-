from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    gemini_api_key: str = ""
    gemini_model: str = "gemini-flash-lite-latest"
    gemini_base_url: str = "https://generativelanguage.googleapis.com/v1beta"
    session_secret: str = "dev-only-secret-change-me"
    api_port: int = 8000
    analyze_rate_per_min: int = 12
    guest_session_ttl_hours: int = 720  # 30 days
    llm_timeout_seconds: float = 12.0
    llm_max_retries: int = 2
    max_text_chars: int = 12000


@lru_cache
def get_settings() -> Settings:
    return Settings()
