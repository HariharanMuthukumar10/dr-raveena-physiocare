import logging
from datetime import datetime
from typing import Optional

from fastapi_mail import FastMail, MessageSchema, MessageType, ConnectionConfig

from app.config import get_settings
from app.models import Appointment

logger = logging.getLogger("vitalmotion.email")
settings = get_settings()


def _mail_config() -> Optional[ConnectionConfig]:
    if not settings.MAIL_ENABLED:
        return None
    return ConnectionConfig(
        MAIL_USERNAME=settings.MAIL_USERNAME,
        MAIL_PASSWORD=settings.MAIL_PASSWORD,
        MAIL_FROM=settings.MAIL_FROM,
        MAIL_FROM_NAME=settings.MAIL_FROM_NAME,
        MAIL_PORT=settings.MAIL_PORT,
        MAIL_SERVER=settings.MAIL_SERVER,
        MAIL_STARTTLS=settings.MAIL_STARTTLS,
        MAIL_SSL_TLS=settings.MAIL_SSL_TLS,
        USE_CREDENTIALS=True,
        VALIDATE_CERTS=True,
    )


def _format_dt(dt: datetime) -> str:
    return dt.strftime("%A, %d %B %Y at %I:%M %p")


async def send_patient_confirmation(appointment: Appointment) -> None:
    config = _mail_config()
    if config is None:
        logger.info("MAIL_ENABLED is False — skipping patient confirmation email.")
        return

    meet_block = (
        f"<p><strong>Google Meet link:</strong> "
        f"<a href='{appointment.meet_link}'>{appointment.meet_link}</a></p>"
        if appointment.meet_link
        else ""
    )

    body = f"""
    <div style="font-family: sans-serif; max-width: 560px; margin: auto;">
      <h2 style="color:#1F4B43;">Your appointment is confirmed</h2>
      <p>Hi {appointment.name},</p>
      <p>Thank you for booking with {settings.CLINIC_NAME}. Here are your session details:</p>
      <ul>
        <li><strong>Type:</strong> {appointment.consultation_type.value.title()}</li>
        <li><strong>Date & time:</strong> {_format_dt(appointment.preferred_date)}</li>
      </ul>
      {meet_block}
      <p>If you need to reschedule, just reply to this email or WhatsApp us.</p>
      <p>— {settings.CLINIC_NAME}</p>
    </div>
    """

    message = MessageSchema(
        subject=f"Appointment Confirmed — {settings.CLINIC_NAME}",
        recipients=[appointment.email],
        body=body,
        subtype=MessageType.html,
    )
    fm = FastMail(config)
    await fm.send_message(message)


async def send_physiotherapist_notification(appointment: Appointment) -> None:
    config = _mail_config()
    if config is None:
        logger.info("MAIL_ENABLED is False — skipping physiotherapist notification email.")
        return

    body = f"""
    <div style="font-family: sans-serif; max-width: 560px; margin: auto;">
      <h2 style="color:#1F4B43;">New appointment request</h2>
      <ul>
        <li><strong>Patient:</strong> {appointment.name}</li>
        <li><strong>Phone:</strong> {appointment.phone}</li>
        <li><strong>Email:</strong> {appointment.email}</li>
        <li><strong>Type:</strong> {appointment.consultation_type.value.title()}</li>
        <li><strong>Preferred date:</strong> {_format_dt(appointment.preferred_date)}</li>
        <li><strong>Notes:</strong> {appointment.notes or "—"}</li>
      </ul>
    </div>
    """

    message = MessageSchema(
        subject=f"New Appointment: {appointment.name} ({appointment.consultation_type.value})",
        recipients=[settings.PHYSIOTHERAPIST_EMAIL],
        body=body,
        subtype=MessageType.html,
    )
    fm = FastMail(config)
    await fm.send_message(message)
