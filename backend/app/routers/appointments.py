import logging

from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Appointment, AppointmentStatus
from app.schemas import AppointmentCreate, AppointmentOut
from app.services.calendar_service import create_calendar_event
from app.services.email_service import send_patient_confirmation, send_physiotherapist_notification

logger = logging.getLogger("vitalmotion.appointments")
router = APIRouter(prefix="/api/appointments", tags=["appointments"])


@router.post("", response_model=AppointmentOut, status_code=201)
async def create_appointment(
    payload: AppointmentCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    """
    Books an appointment:
    1. Persists the request.
    2. Creates a Google Calendar event (+ Google Meet link if online).
    3. Sends a notification email to the physiotherapist.
    4. Sends a confirmation email to the patient.
    Steps 2-4 never block or fail the booking itself — errors are logged and
    the appointment is still confirmed for the patient.
    """
    appointment = Appointment(
        name=payload.name,
        phone=payload.phone,
        email=payload.email,
        consultation_type=payload.consultation_type,
        preferred_date=payload.preferred_date.replace(tzinfo=None),
        notes=payload.notes,
        status=AppointmentStatus.pending,
    )

    db.add(appointment)
    db.commit()
    db.refresh(appointment)

    try:
        event_id, meet_link = create_calendar_event(appointment)
        if event_id:
            appointment.google_event_id = event_id
            appointment.meet_link = meet_link
            appointment.status = AppointmentStatus.confirmed
            db.commit()
            db.refresh(appointment)
    except Exception:
        logger.exception("Calendar step failed; appointment remains saved.")

    # Fire-and-forget email notifications so the API responds quickly
    background_tasks.add_task(send_physiotherapist_notification, appointment)
    background_tasks.add_task(send_patient_confirmation, appointment)

    if appointment.status == AppointmentStatus.confirmed:
        message = (
            "Your online session is confirmed. Check your email for the Google Meet link."
            if payload.consultation_type.value == "online"
            else "Your in-clinic session is confirmed. We'll see you at the clinic!"
        )
    else:
        message = "Your appointment request has been received. The clinic will confirm your slot shortly."

    return AppointmentOut(
        id=appointment.id,
        status=appointment.status,
        meet_link=appointment.meet_link,
        message=message,
    )


@router.get("/{appointment_id}", response_model=AppointmentOut)
def get_appointment(appointment_id: str, db: Session = Depends(get_db)):
    appointment = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found.")
    return AppointmentOut(
        id=appointment.id,
        status=appointment.status,
        meet_link=appointment.meet_link,
        message="Appointment retrieved.",
    )
