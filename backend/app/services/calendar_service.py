import json
import logging
import uuid
from datetime import timedelta
from typing import Optional, Tuple

from google.oauth2 import service_account
from googleapiclient.discovery import build

from app.config import get_settings
from app.models import Appointment, ConsultationType

logger = logging.getLogger("vitalmotion.calendar")
settings = get_settings()

SCOPES = ["https://www.googleapis.com/auth/calendar"]
SESSION_DURATION_MINUTES = 45


def _load_credentials():
    """
    Loads a Google service account credential either from a JSON file path
    or a raw JSON string stored in GOOGLE_SERVICE_ACCOUNT_JSON.
    Domain-wide delegation (GOOGLE_IMPERSONATED_USER) is required to auto-create
    Google Meet links on behalf of the clinic's Google Workspace account.
    """
    raw = settings.GOOGLE_SERVICE_ACCOUNT_JSON
    if not raw:
        return None

    if raw.strip().startswith("{"):
        info = json.loads(raw)
        creds = service_account.Credentials.from_service_account_info(info, scopes=SCOPES)
    else:
        creds = service_account.Credentials.from_service_account_file(raw, scopes=SCOPES)

    if settings.GOOGLE_IMPERSONATED_USER:
        creds = creds.with_subject(settings.GOOGLE_IMPERSONATED_USER)

    return creds


def create_calendar_event(appointment: Appointment) -> Tuple[Optional[str], Optional[str]]:
    """
    Creates a Google Calendar event for the appointment.
    Returns (event_id, meet_link). meet_link is only set for online consultations.
    If Google Calendar integration is disabled or misconfigured, returns (None, None)
    and the appointment is still saved locally — booking never fails because of this.
    """
    if not settings.GOOGLE_CALENDAR_ENABLED:
        logger.info("GOOGLE_CALENDAR_ENABLED is False — skipping calendar event creation.")
        return None, None

    try:
        creds = _load_credentials()
        if creds is None:
            logger.warning("Google credentials not configured — skipping calendar event.")
            return None, None

        service = build("calendar", "v3", credentials=creds)

        start = appointment.preferred_date
        end = start + timedelta(minutes=SESSION_DURATION_MINUTES)

        event_body = {
            "summary": f"Physiotherapy Session — {appointment.name}",
            "description": (
                f"Consultation type: {appointment.consultation_type.value}\n"
                f"Phone: {appointment.phone}\n"
                f"Email: {appointment.email}\n"
                f"Notes: {appointment.notes or '—'}"
            ),
            "start": {"dateTime": start.isoformat(), "timeZone": "Asia/Kolkata"},
            "end": {"dateTime": end.isoformat(), "timeZone": "Asia/Kolkata"},
            "attendees": [{"email": appointment.email}, {"email": settings.PHYSIOTHERAPIST_EMAIL}],
            "reminders": {"useDefault": True},
        }

        conference_version = 0
        if appointment.consultation_type == ConsultationType.online:
            event_body["conferenceData"] = {
                "createRequest": {
                    "requestId": str(uuid.uuid4()),
                    "conferenceSolutionKey": {"type": "hangoutsMeet"},
                }
            }
            conference_version = 1

        created_event = (
            service.events()
            .insert(
                calendarId=settings.GOOGLE_CALENDAR_ID,
                body=event_body,
                conferenceDataVersion=conference_version,
                sendUpdates="all",
            )
            .execute()
        )

        meet_link = None
        if appointment.consultation_type == ConsultationType.online:
            meet_link = created_event.get("hangoutLink")

        return created_event.get("id"), meet_link

    except Exception:
        logger.exception("Failed to create Google Calendar event — continuing without it.")
        return None, None
