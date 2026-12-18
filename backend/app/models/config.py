
from pydantic import BaseModel, Field
from typing import Literal


class SlideshowConfig(BaseModel):
    image_interval: int = Field(gt=0)
    transition: Literal["fade"] = "fade"
    transition_duration: float = Field(gt=0, le=5)
    shuffle: bool = False


class AppConfig(BaseModel):
    slideshow: SlideshowConfig
