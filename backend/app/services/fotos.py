
from pathlib import Path

IMAGE_DIR = Path(__file__).resolve().parents[3] / "frontend" / "images"

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def get_fotos() -> list[str]:
    if not IMAGE_DIR.is_dir():
        return []

    return sorted(
        f"/images/{file.name}"
        for file in IMAGE_DIR.iterdir()
        if file.is_file() and file.suffix.lower() in ALLOWED_EXTENSIONS
    )
