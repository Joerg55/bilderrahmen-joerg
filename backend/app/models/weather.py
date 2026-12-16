from pydantic import BaseModel


class WeatherResponse(BaseModel):
    location: str
    temperature: float
    humidity: int
    condition: str
    description: str