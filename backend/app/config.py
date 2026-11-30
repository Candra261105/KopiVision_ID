from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Settings:
    model_path: Path
    confidence_threshold: float
    max_upload_bytes: int
    max_image_pixels: int
    max_image_dimension: int
    max_concurrent_inferences: int
    cors_origins: tuple[str, ...]
    ai_enabled: bool
    ai_max_concurrent: int
    ai_max_requests_per_minute: int
    allow_unapproved_custom: bool


def _env(primary: str, legacy: str, default: str) -> str:
    value = os.getenv(primary)
    if value is not None and value.strip():
        return value.strip()
    legacy_value = os.getenv(legacy)
    if legacy_value is not None and legacy_value.strip():
        return legacy_value.strip()
    return default


def load_settings() -> Settings:
    root = Path(__file__).resolve().parents[2]
    configured_model = _env("KOPIVISION_MODEL_PATH", "FRUITVISION_MODEL_PATH", "")
    if configured_model:
        model_path = Path(configured_model)
    elif (root / "models" / "cherrypicker_coffee.pt").is_file():
        model_path = root / "models" / "cherrypicker_coffee.pt"
    elif (root / "models" / "fruit_veg_yolo11m.pt").is_file():
        model_path = root / "models" / "fruit_veg_yolo11m.pt"
    else:
        model_path = root / "models" / "yolov8s-world.pt"
    if not model_path.is_absolute():
        model_path = root / model_path
    origins = _env(
        "KOPIVISION_CORS_ORIGINS",
        "FRUITVISION_CORS_ORIGINS",
        "http://127.0.0.1:5173,http://localhost:5173",
    )
    return Settings(
        model_path=model_path,
        confidence_threshold=float(_env("KOPIVISION_CONFIDENCE", "FRUITVISION_CONFIDENCE", "0.45")),
        max_upload_bytes=int(
            _env("KOPIVISION_MAX_UPLOAD_BYTES", "FRUITVISION_MAX_UPLOAD_BYTES", str(10 * 1024 * 1024))
        ),
        max_image_pixels=int(
            _env("KOPIVISION_MAX_IMAGE_PIXELS", "FRUITVISION_MAX_IMAGE_PIXELS", str(16_777_216))
        ),
        max_image_dimension=int(_env("KOPIVISION_MAX_IMAGE_DIMENSION", "FRUITVISION_MAX_IMAGE_DIMENSION", "8192")),
        max_concurrent_inferences=int(
            _env("KOPIVISION_MAX_CONCURRENT_INFERENCES", "FRUITVISION_MAX_CONCURRENT_INFERENCES", "1")
        ),
        cors_origins=tuple(item.strip() for item in origins.split(",") if item.strip()),
        ai_enabled=_env("KOPIVISION_AI_ENABLED", "FRUITVISION_AI_ENABLED", "false").lower() == "true",
        ai_max_concurrent=int(_env("KOPIVISION_AI_MAX_CONCURRENT", "FRUITVISION_AI_MAX_CONCURRENT", "1")),
        ai_max_requests_per_minute=int(
            _env("KOPIVISION_AI_MAX_REQUESTS_PER_MINUTE", "FRUITVISION_AI_MAX_REQUESTS_PER_MINUTE", "10")
        ),
        allow_unapproved_custom=(
            _env("KOPIVISION_ALLOW_UNAPPROVED_CUSTOM", "FRUITVISION_ALLOW_UNAPPROVED_CUSTOM", "false").lower()
            == "true"
        ),
    )
