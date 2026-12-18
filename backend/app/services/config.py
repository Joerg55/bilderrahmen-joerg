
from pathlib import Path

import yaml
from pydantic import ValidationError

from app.models.config import AppConfig


CONFIG_FILE = Path(__file__).resolve().parents[3] / "config" / "settings.yaml"


class ConfigError(Exception):
    pass


def get_config() -> AppConfig:
    try:
        with CONFIG_FILE.open("r", encoding="utf-8") as file:
            raw_data = yaml.safe_load(file)

        if not isinstance(raw_data, dict):
            raise ConfigError("Konfigurationsdatei ist leer oder ungültig")

        return AppConfig(**raw_data)

    except FileNotFoundError as exc:
        raise ConfigError("Konfigurationsdatei nicht gefunden") from exc

    except yaml.YAMLError as exc:
        raise ConfigError("Fehler beim Lesen der YAML-Datei") from exc

    except ValidationError as exc:
        raise ConfigError("Ungültige Konfigurationswerte") from exc
