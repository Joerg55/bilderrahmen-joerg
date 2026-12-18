from fastapi import APIRouter, HTTPException
from app.models.weather import WeatherResponse
from app.services import weather

router = APIRouter()

@router.get("/weather", response_model=WeatherResponse)
async def get_weather():
    try:
        return await weather.get_weather()

    except weather.WeatherServiceUnavailable:
        raise HTTPException(
            status_code=503,
            detail="Wetterdienst momentan nicht erreichbar",
        )

    except weather.WeatherServiceError:
        raise HTTPException(
            status_code=502,
            detail="Wetterdienst hat ungültige Daten geliefert",
        )