#aktivierung uvicorn per terminal: uvicorn app.main:app --app-dir backend --reload --host 0.0.0.0

from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.routers import health, weather, fotos, config, events

app = FastAPI(
    title="Dashboard API",
    version="0.1.0",
)

# Pfad zum Frontend
FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"

# Statische Dateien bereitstellen
app.mount("/css", StaticFiles(directory=FRONTEND_DIR / "css"), name="css")
app.mount("/js", StaticFiles(directory=FRONTEND_DIR / "js"), name="js")
app.mount("/images", StaticFiles(directory=FRONTEND_DIR / "images"), name="images")
app.mount("/assets", StaticFiles(directory=FRONTEND_DIR / "assets"), name="assets")

# Startseite ausliefern
@app.get("/", include_in_schema=False)
async def index():
    return FileResponse(FRONTEND_DIR / "index.html")

#router anmelden
app.include_router(health.router, prefix="/api", tags=["Health"])
app.include_router(weather.router, prefix="/api", tags=["Weather"])
app.include_router(fotos.router, prefix="/api", tags=["fotos"])
app.include_router(config.router, prefix="/api", tags=["Config"])
app.include_router(events.router, prefix="/api", tags=["Events"])