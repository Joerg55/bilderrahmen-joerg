
import logging
import subprocess
from pathlib import Path
from threading import Lock
from time import monotonic

# ------------------------------------------------------------------------------

IMAGE_DIR = Path(__file__).resolve().parents[3] / "frontend" / "images"

ONEDRIVE_REMOTE = "onedrive:/bilderrahmen02"
SYNC_INTERVAL = 10 * 60  # 10 Minuten

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}

logger = logging.getLogger(__name__)
_last_sync = 0.0
_sync_lock = Lock()

# ------------------------------------------------------------------------------
def sync_onedrive() -> None:
    global _last_sync

    with _sync_lock:
        if monotonic() - _last_sync < SYNC_INTERVAL:
            return

        try:
            IMAGE_DIR.mkdir(parents=True, exist_ok=True)

            subprocess.run(
                [
                    "rclone",
                    "copy",
                    ONEDRIVE_REMOTE,
                    str(IMAGE_DIR),
                ],
                check=True,
                capture_output=True,
                text=True,
                timeout=120,
            )

            _last_sync = monotonic()
            logger.info("OneDrive-Fotos synchronisiert")

        except (subprocess.SubprocessError, OSError) as error:
            logger.warning(
                "OneDrive-Synchronisation fehlgeschlagen: %s", error
            )


# ------------------------------------------------------------------------------
def get_fotos() -> list[str]:
    sync_onedrive()

    return sorted(
        f"/images/{file.name}"
        for file in IMAGE_DIR.iterdir()
        if file.is_file() and file.suffix.lower() in ALLOWED_EXTENSIONS
    )
