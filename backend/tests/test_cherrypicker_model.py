from pathlib import Path

from PIL import Image

from app.config import load_settings
from app.inference.base import RawDetection
from app.services.model_registry import load_runtime
from app.services.prediction_service import PredictionService


def test_load_runtime_with_cherrypicker_model() -> None:
    model_path = Path("models/cherrypicker_coffee.pt")
    assert model_path.is_file()

    runtime = load_runtime(model_path, confidence_threshold=0.45)

    assert runtime.model_loaded is True
    assert runtime.mode == "custom"
    assert runtime.class_names == ("ripe", "semi_ripe", "unripe", "overripe", "diseased")


def test_load_settings_prefers_cherrypicker_by_default(monkeypatch) -> None:
    monkeypatch.delenv("KOPIVISION_MODEL_PATH", raising=False)
    monkeypatch.delenv("FRUITVISION_MODEL_PATH", raising=False)
    settings = load_settings()
    assert settings.model_path.name == "cherrypicker_coffee.pt"


def test_cherrypicker_prediction_localizes_five_coffee_classes() -> None:
    service = PredictionService(
        provider=lambda _image: [
            RawDetection(label="ripe", confidence=0.92, box=(0.10, 0.10, 0.25, 0.25)),
            RawDetection(label="semi_ripe", confidence=0.84, box=(0.30, 0.10, 0.45, 0.25)),
            RawDetection(label="unripe", confidence=0.81, box=(0.50, 0.10, 0.65, 0.25)),
            RawDetection(label="overripe", confidence=0.79, box=(0.10, 0.40, 0.25, 0.55)),
            RawDetection(label="diseased", confidence=0.77, box=(0.30, 0.40, 0.45, 0.55)),
        ],
        model_loaded=True,
        mode="custom",
        class_names=("ripe", "semi_ripe", "unripe", "overripe", "diseased"),
        stable_detection_ids=True,
    )

    result = service.predict(Image.new("RGB", (320, 320), (160, 40, 40)))

    assert len(result.detections) == 5
    by_class = {item.class_name: item for item in result.detections}
    assert by_class["ripe"].fruit == "Ceri Matang"
    assert by_class["semi_ripe"].fruit == "Setengah Matang"
    assert by_class["unripe"].fruit == "Mentah"
    assert by_class["overripe"].fruit == "Terlalu Matang"
    assert by_class["diseased"].fruit == "Berpenyakit"
    assert by_class["ripe"].crop_image is not None
    assert by_class["ripe"].color_indicator is not None
    assert "kopi" in result.limitation.lower()
