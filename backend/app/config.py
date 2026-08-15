from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # General
    ENVIRONMENT: str = "development"
    FRONTEND_ORIGIN: str = "http://localhost:3000"

    # Database
    DATABASE_URL: str = "sqlite:///./vitalmotion.db"

    # Clinic
    CLINIC_NAME: str = "VitalMotion Physiotherapy"
    PHYSIOTHERAPIST_EMAIL: str = "care@vitalmotion.clinic"

    # SMTP / Email (fastapi-mail)
    MAIL_USERNAME: str = ""
    MAIL_PASSWORD: str = ""
    MAIL_FROM: str = "no-reply@vitalmotion.clinic"
    MAIL_FROM_NAME: str = "VitalMotion Physiotherapy"
    MAIL_SERVER: str = "smtp.gmail.com"
    MAIL_PORT: int = 587
    MAIL_STARTTLS: bool = True
    MAIL_SSL_TLS: bool = False
    MAIL_ENABLED: bool = False  # set True once SMTP creds are provided

    # Google Calendar / Meet integration
    GOOGLE_CALENDAR_ENABLED: bool = False
    GOOGLE_SERVICE_ACCOUNT_JSON: str = ""  # path to service account json, or raw JSON string
    GOOGLE_CALENDAR_ID: str = "primary"
    GOOGLE_IMPERSONATED_USER: str = ""  # required for domain-wide delegation (to create Meet links)

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
