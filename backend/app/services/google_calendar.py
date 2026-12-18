
from pathlib import Path
from datetime import datetime, timezone
from threading import Lock

from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request
from googleapiclient.discovery import build


BASE_DIR = Path(__file__).resolve().parents[3]
CONFIG_DIR = BASE_DIR / "config"

CLIENT_FILE = CONFIG_DIR / "google-oauth.json"
TOKEN_FILE = CONFIG_DIR / "token.json"

SCOPES = ["https://www.googleapis.com/auth/calendar.readonly"]

_auth_lock = Lock()


# ------------------------------------------------------------
def authenticate():
    with _auth_lock:

        if not TOKEN_FILE.exists():
            raise RuntimeError("Google-Anmeldung fehlt (token.json)")

        credentials = Credentials.from_authorized_user_file(
            TOKEN_FILE, SCOPES
        )

        if credentials.expired:

            if not credentials.refresh_token:
                raise RuntimeError("Google-Token abgelaufen, keine Erneuerung möglich")

            credentials.refresh(Request())

            TOKEN_FILE.write_text(credentials.to_json())

        if not credentials.valid:
            raise RuntimeError("Google-Anmeldung ist ungültig")

        return credentials


# ------------------------------------------------------------
def get_events():
    credentials = authenticate()

    service = build(
        "calendar",
        "v3",
        credentials=credentials,
        cache_discovery=False
    )

    now = datetime.now().astimezone()
    today = now.date()

    start_of_day = datetime.combine(
        today,
        datetime.min.time(),
        tzinfo=now.tzinfo
    )

    end_of_day = datetime.combine(
        today,
        datetime.max.time(),
        tzinfo=now.tzinfo
    )

    events_result = service.events().list(
        calendarId="primary",
        timeMin=start_of_day.isoformat(),
        timeMax=end_of_day.isoformat(),
        maxResults=50,
        singleEvents=True,
        orderBy="startTime",
    ).execute()

    return events_result.get("items", [])


# ------------------------------------------------------------
def get_formatted_events():
    events = get_events()
    formatted_events = []

    for event in events:
        start = event.get("start", {})
        end = event.get("end", {})

        all_day = "date" in start

        formatted_events.append({
            "title": event.get("summary", "Ohne Titel"),
            "start": start.get("date") or start.get("dateTime"),
            "end": end.get("date") or end.get("dateTime"),
            "all_day": all_day,
        })

    return formatted_events
