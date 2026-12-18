from pathlib import Path

from google_auth_oauthlib.flow import InstalledAppFlow
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from datetime import datetime, timezone
from google.auth.transport.requests import Request

BASE_DIR = Path(__file__).resolve().parents[3]
CONFIG_DIR = BASE_DIR / "config"

CLIENT_FILE = CONFIG_DIR / "google-oauth.json"
TOKEN_FILE = CONFIG_DIR / "token.json"

SCOPES = ["https://www.googleapis.com/auth/calendar.readonly"]


#------------------------------------------------------------------------------
def authenticate():
    credentials = None

    if TOKEN_FILE.exists():
        credentials = Credentials.from_authorized_user_file(
            TOKEN_FILE, SCOPES
        )

    if credentials and credentials.expired and credentials.refresh_token:
        credentials.refresh(Request())

    elif not credentials or not credentials.valid:
        flow = InstalledAppFlow.from_client_secrets_file(
            CLIENT_FILE, SCOPES
        )

        credentials = flow.run_local_server(
            host="127.0.0.1",
            port=8080,
            open_browser=False,
        )

    TOKEN_FILE.write_text(credentials.to_json())

    return credentials


#--------------------------------------------------------------------
def get_events():
    credentials = authenticate()

    service = build("calendar", "v3", credentials=credentials)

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

#--------------------------------------------------------------------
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