from app.models.weather import WeatherResponse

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
        "temperature": 12.5,
        # "temperature": "zwölf",
        "humidity": 68,
        "condition": "cloudy",
        "description": "Leicht bewölkt",
    }

    return WeatherResponse(**raw_data)