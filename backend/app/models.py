import uuid
import enum
from datetime import datetime

from sqlalchemy import Column, String, DateTime, Enum, Text
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.types import TypeDecorator, CHAR

from app.database import Base


class GUID(TypeDecorator):
    """Platform-independent UUID type: uses Postgres UUID, else CHAR(36)."""

    impl = CHAR
    cache_ok = True

    def load_dialect_impl(self, dialect):
        if dialect.name == "postgresql":
            return dialect.type_descriptor(PG_UUID())
        return dialect.type_descriptor(CHAR(36))

    def process_bind_param(self, value, dialect):
        if value is None:
            return value
        return str(value)

    def process_result_value(self, value, dialect):
        if value is None:
            return value
        return str(value)


class ConsultationType(str, enum.Enum):
    online = "online"
    offline = "offline"


class AppointmentStatus(str, enum.Enum):
    pending = "pending"
    confirmed = "confirmed"
    failed = "failed"
    cancelled = "cancelled"


class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(GUID(), primary_key=True, default=uuid.uuid4)
    name = Column(String(120), nullable=False)
    phone = Column(String(20), nullable=False)
    email = Column(String(255), nullable=False)
    consultation_type = Column(Enum(ConsultationType), nullable=False)
    preferred_date = Column(DateTime, nullable=False)
    notes = Column(Text, nullable=True)

    status = Column(Enum(AppointmentStatus), default=AppointmentStatus.pending, nullable=False)
    google_event_id = Column(String(255), nullable=True)
    meet_link = Column(String(500), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
