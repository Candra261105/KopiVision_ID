from pathlib import Path

from app.config import load_settings
from app.main import app
from app.services.ai_explainer import AIExplainer, AIRequest
from app.services.model_registry import load_runtime
from app.services.prediction_service import _capabilities


def test_env_priority_and_legacy_fallback(monkeypatch) -> None:
    keys = ("MODEL_PATH", "CONFIDENCE", "CORS_ORIGINS", "AI_PROVIDER")
    for suffix in keys:
        monkeypatch.delenv(f"KOPIVISION_{suffix}", raising=False)
        monkeypatch.delenv(f"FRUITVISION_{suffix}", raising=False)

    monkeypatch.setenv("FRUITVISION_MODEL_PATH", "models/yolov8s-world.pt")
    monkeypatch.setenv("FRUITVISION_CONFIDENCE", "0.66")
    assert load_settings().model_path.name == "yolov8s-world.pt"
    assert load_settings().confidence_threshold == 0.66

    monkeypatch.setenv("KOPIVISION_MODEL_PATH", "models/cherrypicker_coffee.pt")
    monkeypatch.setenv("KOPIVISION_CONFIDENCE", "0.55")
    assert load_settings().model_path.name == "cherrypicker_coffee.pt"
    assert load_settings().confidence_threshold == 0.55


def test_empty_env_values_fall_back_to_legacy_or_default(monkeypatch) -> None:
    for suffix in ("MODEL_PATH", "CONFIDENCE", "MAX_UPLOAD_BYTES", "AI_PROVIDER"):
        monkeypatch.delenv(f"KOPIVISION_{suffix}", raising=False)
        monkeypatch.delenv(f"FRUITVISION_{suffix}", raising=False)

    monkeypatch.setenv("KOPIVISION_MODEL_PATH", "")
    monkeypatch.setenv("FRUITVISION_MODEL_PATH", "models/yolov8s-world.pt")
    monkeypatch.setenv("KOPIVISION_CONFIDENCE", "")
    monkeypatch.setenv("FRUITVISION_CONFIDENCE", "0.62")
    monkeypatch.setenv("KOPIVISION_MAX_UPLOAD_BYTES", "   ")
    settings = load_settings()
    assert settings.model_path.name == "yolov8s-world.pt"
    assert settings.confidence_threshold == 0.62
    assert settings.max_upload_bytes == 10 * 1024 * 1024

    monkeypatch.setenv("FRUITVISION_MODEL_PATH", "")
    monkeypatch.setenv("FRUITVISION_CONFIDENCE", "")
    default_settings = load_settings()
    assert default_settings.model_path.name == "cherrypicker_coffee.pt"
    assert default_settings.confidence_threshold == 0.45

    monkeypatch.setenv("KOPIVISION_AI_PROVIDER", "")
    monkeypatch.setenv("FRUITVISION_AI_PROVIDER", "groq")
    assert AIExplainer(api_key=None).provider == "groq"

    monkeypatch.setenv("FRUITVISION_AI_PROVIDER", "  ")
    assert AIExplainer(api_key=None).provider == "openrouter"


def test_backend_branding_and_class_count() -> None:
    assert app.title == "KopiVision ID"
    assert load_runtime(Path("models/tidak-ada.pt"), 0.45).name == "KopiVision ID belum memiliki bobot model"
    assert _capabilities(True, "custom", class_count=5)["detector"].detail == (
        "Detector custom aktif untuk 5 kelas dan sudah melewati gate."
    )
    assert "tiga kelas" not in _capabilities(True, "custom")["detector"].detail


def test_ai_explainer_uses_new_provider_and_coffee_prompt(monkeypatch) -> None:
    captured: dict[str, bytes] = {}

    def transport(_url: str, _headers: dict[str, str], body: bytes) -> bytes:
        captured["body"] = body
        return b'{"choices":[{"message":{"content":"{}"}}]}'

    monkeypatch.delenv("KOPIVISION_AI_PROVIDER", raising=False)
    monkeypatch.setenv("FRUITVISION_AI_PROVIDER", "groq")
    assert AIExplainer(api_key=None).provider == "groq"

    monkeypatch.setenv("KOPIVISION_AI_PROVIDER", "openrouter")
    assert AIExplainer(api_key=None).provider == "openrouter"

    AIExplainer(provider="openrouter", api_key="k", transport=transport).explain(
        AIRequest(detections=[{"class_name": "ripe", "confidence": 0.9}], quality_warnings=[])
    )
    assert "ceri kopi" in captured["body"].decode("utf-8")
