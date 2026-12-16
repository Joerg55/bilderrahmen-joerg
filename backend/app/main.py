#aktivierung uvicorn per terminal: uvicorn app.main:app --app-dir backend --reload --host 0.0.0.0

from fastapi import FastAPI
from app.routers import health, weather

app = FastAPI(
    title="Dashboard API",
    version="0.1.0",
)

app.include_router(
    health.router,
    prefix="/api",
    tags=["Health"],
)

app.include_router(
    weather.router,
    prefix="/api",
    tags=["Weather"],
)