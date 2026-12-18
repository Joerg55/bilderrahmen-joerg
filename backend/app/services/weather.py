
import httpx

from pydantic import ValidationError

from app.models.weather import (
    WeatherResponse,
    CurrentWeather,
    DailyForecast,
)


API_URL = "https://api.open-meteo.com/v1/forecast"

LOCATION = "Vechelde"
LATITUDE = 52.39
LONGITUDE = 10.39


class WeatherServiceUnavailable(Exception):
    pass


class WeatherServiceError(Exception):
    pass


def get_description(code: int) -> str:
    descriptions = {
        0: "Klarer Himmel",
        1: "Überwiegend klar",
        2: "Teilweise bewölkt",
        3: "Bedeckt",
        45: "Nebel",
        48: "Nebel mit Reif",
        51: "Leichter Nieselregen",
        53: "Nieselregen",
        55: "Starker Nieselregen",
        61: "Leichter Regen",
        63: "Regen",
        65: "Starker Regen",
        71: "Leichter Schneefall",
        73: "Schneefall",
        75: "Starker Schneefall",
        77: "Schneegriesel",
        80: "Leichte Regenschauer",
        81: "Regenschauer",
        82: "Starke Regenschauer",
        85: "Schneeschauer",
        86: "Starke Schneeschauer",
        95: "Gewitter",
        96: "Gewitter mit Hagel",
        99: "Starkes Gewitter mit Hagel",
    }

    return descriptions.get(code, "Unbekannt")


async def get_weather() -> WeatherResponse:
    params = {
        "latitude": LATITUDE,
        "longitude": LONGITUDE,
        "current": (
            "temperature_2m,"
            "relative_humidity_2m,"
            "weather_code,"
            "wind_speed_10m,"
            "wind_direction_10m"
        ),
        "daily": (
            "weather_code,"
            "temperature_2m_max,"
            "temperature_2m_min,"
            "sunshine_duration,"
            "precipitation_probability_max"
        ),
        "forecast_days": 3,
        "timezone": "Europe/Berlin",
        "wind_speed_unit": "kmh",
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(API_URL, params=params)
            response.raise_for_status()
            raw_data = response.json()

    except httpx.HTTPError as exc:
        raise WeatherServiceUnavailable(
            "Wetterdienst nicht erreichbar"
        ) from exc

    try:
        current_data = raw_data["current"]
        daily_data = raw_data["daily"]

        current = CurrentWeather(
            temperature=current_data["temperature_2m"],
            humidity=current_data["relative_humidity_2m"],
            weather_code=current_data["weather_code"],
            description=get_description(current_data["weather_code"]),
            wind_speed=current_data["wind_speed_10m"],
            wind_direction=current_data["wind_direction_10m"],
        )

        forecast = []

        for i in range(3):
            code = daily_data["weather_code"][i]

            forecast.append(
                DailyForecast(
                    date=daily_data["time"][i],
                    weather_code=code,
                    description=get_description(code),
                    temperature_max=daily_data["temperature_2m_max"][i],
                    temperature_min=daily_data["temperature_2m_min"][i],
                    sunshine_hours=round(
                        daily_data["sunshine_duration"][i] / 3600, 1
                    ),
                    precipitation_probability=(
                        daily_data["precipitation_probability_max"][i] or 0
                    ),
                )
            )

        return WeatherResponse(
            location=LOCATION,
            current=current,
            forecast=forecast,
        )

    except (KeyError, IndexError, TypeError, ValidationError) as exc:
        raise WeatherServiceError(
            "Ungültige Wetterdaten"
        ) from exc
