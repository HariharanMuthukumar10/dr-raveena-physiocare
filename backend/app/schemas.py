from datetime import datetime
from zoneinfo import ZoneInfo
from typing import Optional
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, field_validator

from app.models import ConsultationType, AppointmentStatus


class AppointmentCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    phone: str = Field(..., min_length=7, max_length=20)
    email: EmailStr
    consultation_type: ConsultationType
    preferred_date: datetime
    notes: Optional[str] = Field(default=None, max_length=1000)

    @field_validator("preferred_date")
    @classmethod
    def must_be_future(cls, value: datetime) -> datetime:
        """Accept a patient's selected time as Asia/Kolkata clinic time."""
        clinic_tz = ZoneInfo("Asia/Kolkata")
        clinic_time = value.replace(tzinfo=clinic_tz) if value.tzinfo is None else value.astimezone(clinic_tz)
        if clinic_time <= datetime.now(clinic_tz):
            raise ValueError("Preferred date must be in the future.")
        # Persist as a timezone-naive Asia/Kolkata value so SQLite and Postgres
        # behave the same, while Calendar receives the correct local wall time.
        return clinic_time.replace(tzinfo=None)


class AppointmentOut(BaseModel):
    id: UUID
    status: AppointmentStatus
    meet_link: Optional[str] = None
    message: str

    model_config = {"from_attributes": True}


class AppointmentRecord(BaseModel):
    id: UUID
    name: str
    phone: str
    email: EmailStr
    consultation_type: ConsultationType
    preferred_date: datetime
    notes: Optional[str] = None
    status: AppointmentStatus
    meet_link: Optional[str] = None
    created_at: datetime

    model_config = {"from_attributes": True}
