from pydantic import BaseModel, Field
from typing import Literal

class SlideshowConfig(BaseModel):
    image_interval: int = Field(gt=0)
    transition: Literal["fade"] = "fade"
    transition_duration: float = Field(gt=0, le=5)
    shuffle: bool = False


# class DisplayConfig(BaseModel):
#     theme: Literal["dark", "light"] = "dark"
#     show_seconds: bool = False


class DisplayConfig(BaseModel):
    theme: str = "dark"
    show_seconds: bool = False

    def model_post_init(self, __context):
        if self.theme not in ("dark", "light"):
            self.theme = "light"    


class AppConfig(BaseModel):
    slideshow: SlideshowConfig
    display: DisplayConfig
