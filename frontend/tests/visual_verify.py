from __future__ import annotations

import json
import os
import re
from pathlib import Path

from playwright.sync_api import Route, sync_playwright

SAMPLE_IMAGE = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='480'%3E"
    "%3Crect width='640' height='480' fill='%23182822'/%3E"
    "%3Ccircle cx='140' cy='220' r='55' fill='%2322c55e'/%3E"
    "%3Ccircle cx='280' cy='180' r='50' fill='%23eab308'/%3E"
    "%3Ccircle cx='420' cy='250' r='48' fill='%23f97316'/%3E"
    "%3C/svg%3E"
)

SAMPLE_CROP = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E"
    "%3Crect width='100' height='100' fill='%23223830'/%3E"
    "%3Ccircle cx='50' cy='50' r='38' fill='%23e06d2d'/%3E%3C/svg%3E"
)


def make_detection(det_id: int, class_name: str, fruit: str, confidence: float, box: dict[str, float]) -> dict:
    return {
        "id": det_id,
        "class_name": class_name,
        "fruit": fruit,
        "confidence": confidence,
        "box": box,
        "stage": class_name,
        "stage_available": True,
        "review_status": "accepted",
        "warnings": [],
        "conditions": {},
        "crop_image": SAMPLE_CROP,
        "color_indicator": {
            "hue_segments": {"merah": 45.0, "kuning": 30.0, "hijau": 25.0},
            "saturation": 0.78,
            "value": 0.72,
            "status": "available",
            "detail": "Profil warna ceri kopi terukur.",
        },
    }


SAMPLE_PREDICTION = {
    "model_available": True,
    "mode": "custom",
    "message": "Terdeteksi 5 ceri kopi pada 5 kelas kematangan.",
    "limitation": "Khusus buah ceri kopi di ranting.",
    "original_image": SAMPLE_IMAGE,
    "enhanced_image": SAMPLE_IMAGE,
    "enhancement_status": "enhanced",
    "enhancement_steps": ["gamma 0.90", "contrast stretch (p5-p95)"],
    "quality": {
        "width": 640,
        "height": 480,
        "brightness": 128,
        "contrast": 72,
        "noise": 0.35,
        "glare_ratio": 0.01,
        "blur_score": 210.0,
        "warnings": [],
    },
    "detections": [
        make_detection(1, "ripe", "ceri kopi matang", 0.94, {"x1": 0.08, "y1": 0.20, "x2": 0.24, "y2": 0.45}),
        make_detection(2, "semi_ripe", "ceri kopi setengah matang", 0.89, {"x1": 0.26, "y1": 0.25, "x2": 0.42, "y2": 0.50}),
        make_detection(3, "unripe", "ceri kopi mentah", 0.91, {"x1": 0.45, "y1": 0.22, "x2": 0.60, "y2": 0.48}),
        make_detection(4, "overripe", "ceri kopi terlalu matang", 0.86, {"x1": 0.62, "y1": 0.30, "x2": 0.78, "y2": 0.56}),
        make_detection(5, "diseased", "ceri kopi berpenyakit", 0.83, {"x1": 0.79, "y1": 0.24, "x2": 0.94, "y2": 0.52}),
    ],
    "capabilities": {
        "detector": {"status": "available", "detail": "Model 5 kelas ceri kopi aktif."},
    },
    "recommendations": ["Petik ceri matang dan buang buah cacat/berpenyakit."],
    "ai": None,
    "inspection_id": "insp_20261130_kopi",
}


def resolve_chromium() -> str | None:
    env_path = os.getenv("KOPIVISION_CHROMIUM") or os.getenv("FRUITVISION_CHROMIUM")
    if env_path:
        return env_path
    local_app = Path(os.environ.get("LOCALAPPDATA", ""))
    candidates = [
        local_app / "ms-playwright/chromium-1255/chrome-win64/chrome.exe",
        local_app / "ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe",
        local_app / "Programs/Opera/opera.exe",
    ]
    for candidate in candidates:
        if candidate.is_file():
            return str(candidate)
    return None


def handle_route(route: Route) -> None:
    url = route.request.url
    if "/api/model-info" in url:
        route.fulfill(
            status=200,
            content_type="application/json",
            body=json.dumps(
                {
                    "name": "cherrypicker_coffee.pt",
                    "mode": "custom",
                    "model_available": True,
                    "classes": ["ripe", "semi_ripe", "unripe", "overripe", "diseased"],
                    "stage_classes": ["ripe", "semi_ripe", "unripe", "overripe", "diseased"],
                    "limitation": "Hanya mendeteksi 5 fase buah ceri kopi.",
                }
            ),
        )
    elif "/api/predict/image" in url:
        route.fulfill(status=200, content_type="application/json", body=json.dumps(SAMPLE_PREDICTION))
    else:
        route.continue_()


def run_visual_verification() -> int:
    out_dir = Path("test-results/ui-verification")
    out_dir.mkdir(parents=True, exist_ok=True)
    viewports = [
        ("01_desktop_1280.png", {"width": 1280, "height": 850}),
        ("02_tablet_768.png", {"width": 768, "height": 1024}),
        ("03_mobile_390.png", {"width": 390, "height": 844}),
    ]

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, executable_path=resolve_chromium())

        for filename, viewport in viewports:
            context = browser.new_context(viewport=viewport)
            page = context.new_page()
            page.route("**/api/**", handle_route)
            page.goto("http://127.0.0.1:5173", wait_until="networkidle")

            page.get_by_role("button", name=re.compile(r"Dompolan Campur")).click()
            boxes = page.locator(".kotak-deteksi")
            boxes.first.wait_for(timeout=15000)
            assert boxes.count() == 5, f"{filename}: diharapkan 5 kotak pada mode semua, dapat {boxes.count()}"

            page.get_by_role("button", name="Mode Panen", exact=True).click()
            page.wait_for_timeout(150)
            assert boxes.count() == 3, f"{filename}: diharapkan 3 kotak pada Mode Panen, dapat {boxes.count()}"

            overflow = page.evaluate(
                "document.documentElement.scrollWidth - document.documentElement.clientWidth"
            )
            assert overflow == 0, f"{filename}: overflow horizontal {overflow}px"

            target = out_dir / filename
            page.screenshot(path=str(target), full_page=True)
            print(f"Captured: {target} (5 -> 3 Mode Panen, overflow={overflow})")
            context.close()

        browser.close()

    return 0


if __name__ == "__main__":
    raise SystemExit(run_visual_verification())
