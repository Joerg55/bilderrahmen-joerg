
from fastapi import APIRouter, HTTPException

from app.models.config import AppConfig
from app.services import config

router = APIRouter()


@router.get("/config", response_model=AppConfig)
async def get_config():
    try:
        return config.get_config()

    except config.ConfigError:
        raise HTTPException(
            status_code=500,
            detail="Konfiguration konnte nicht geladen werden",
        )
