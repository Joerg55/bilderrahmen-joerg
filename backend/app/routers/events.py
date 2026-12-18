from fastapi import APIRouter, HTTPException
from app.services import google_calendar

router = APIRouter()


@router.get("/events")
async def get_events():
    try:
        return google_calendar.get_formatted_events()
    except Exception:
        raise HTTPException(
            status_code=502,
            detail="Google Kalender momentan nicht erreichbar",
        )