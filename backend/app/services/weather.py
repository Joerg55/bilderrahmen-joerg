from app.models.weather import WeatherResponse
from pydantic import ValidationError

class WeatherServiceUnavailable(Exception):
    pass

class WeatherServiceError(Exception):
    pass

# def get_weather() -> WeatherResponse:
#     # Später: Wetterdienst aufrufen und Daten verarbeiten
#     ...


def get_weather() -> WeatherResponse:
    raw_data = {
        "location": "Wendeburg",
        # "temperature": "zwölf",
        "temperature": 12.0,
        "humidity": 68,
        "condition": "cloudy",
        "description": "Leicht bewölkt",
    }

    try:
        return WeatherResponse(**raw_data)
    except ValidationError as exc:
        raise WeatherServiceError("Ungültige Wetterdaten") from exc