from __future__ import annotations

import argparse
import os
import re
from pathlib import Path

from playwright.sync_api import sync_playwright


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


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--url", default="http://127.0.0.1:5173")
    parser.add_argument("--output", type=Path, default=Path("test-results/kopivision-smoke.png"))
    args = parser.parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, executable_path=resolve_chromium())

        desktop = browser.new_context(viewport={"width": 1280, "height": 850})
        page = desktop.new_page()
        page.goto(args.url, wait_until="networkidle")

        heading = page.locator("h1")
        heading.wait_for()
        heading_text = heading.inner_text()
        assert "BACA KEMATANGAN" in heading_text and "CERI KOPI" in heading_text, (
            f"Heading tidak sesuai: {heading_text}"
        )

        page.get_by_label("Unggah gambar").wait_for(state="attached")
        sample_btn = page.get_by_role("button", name=re.compile(r"Dompolan Campur"))
        sample_btn.wait_for()
        sample_btn.click()

        boxes = page.locator(".kotak-deteksi")
        boxes.first.wait_for(timeout=30000)
        assert boxes.count() >= 1, "Kotak deteksi tidak muncul setelah klik foto contoh."
        assert page.locator(".spanduk-status--galat").count() == 0, "Banner galat muncul saat uji contoh."

        desktop_overflow = page.evaluate(
            "document.documentElement.scrollWidth - document.documentElement.clientWidth"
        )
        assert desktop_overflow == 0, f"Overflow horizontal desktop: {desktop_overflow}px"
        page.screenshot(path=str(args.output), full_page=True)
        desktop.close()

        mobile = browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        mobile_page = mobile.new_page()
        mobile_page.goto(args.url, wait_until="networkidle")
        mobile_overflow = mobile_page.evaluate(
            "document.documentElement.scrollWidth - document.documentElement.clientWidth"
        )
        assert mobile_overflow == 0, f"Overflow horizontal mobile: {mobile_overflow}px"

        mobile_page.evaluate("window.scrollTo(0, 400)")
        mobile_page.wait_for_timeout(150)
        transform = mobile_page.locator(".biji-melayang").first.evaluate("el => el.style.transform")
        assert re.fullmatch(r"translate3d\(0(?:px)?,\s*0px,\s*0(?:px)?\)", transform), (
            f"Paralaks tetap bergerak saat reduced-motion: {transform!r}"
        )
        mobile.close()
        browser.close()

    print(f"Smoke test KopiVision lulus: {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
