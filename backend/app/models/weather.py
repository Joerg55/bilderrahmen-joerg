
from pydantic import BaseModel


class CurrentWeather(BaseModel):
    temperature: float
    humidity: int
    weather_code: int
    description: str
    wind_speed: float
    wind_direction: int


class DailyForecast(BaseModel):
    date: str
    weather_code: int
    description: str
    temperature_max: float
    temperature_min: float
    sunshine_hours: float
    precipitation_probability: int


class WeatherResponse(BaseModel):
    location: str
    current: CurrentWeather
    forecast: list[DailyForecast]
