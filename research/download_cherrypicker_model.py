"""Downloader untuk bobot CherryPicker YOLOv8s (5 fase ceri kopi)."""

from __future__ import annotations

import argparse
from pathlib import Path
import sys
import urllib.request

MODEL_REPO = "Didi1316/CherryPicker"
MODEL_FILENAME = "cherrypicker_coffee.pt"
MODEL_URL = f"https://raw.githubusercontent.com/{MODEL_REPO}/main/models/best.pt"
EXPECTED_SIZE = 22_509_738


def ensure_cherrypicker_model(destination: Path | None = None) -> Path:
    """Unduh bobot bila belum ada atau ukurannya tidak lengkap."""
    if destination is None:
        root = Path(__file__).resolve().parent.parent
        destination = root / "models" / MODEL_FILENAME

    if destination.is_file() and destination.stat().st_size == EXPECTED_SIZE:
        print(f"[OK] Model sudah tersedia di {destination}")
        return destination

    destination.parent.mkdir(parents=True, exist_ok=True)
    temporary = destination.with_suffix(".pt.part")
    print(f"[*] Mengunduh bobot CherryPicker dari GitHub ({MODEL_REPO})...")
    req = urllib.request.Request(MODEL_URL, headers={"User-Agent": "FruitVisionID/1.0"})
    try:
        with urllib.request.urlopen(req) as resp, temporary.open("wb") as output:
            while chunk := resp.read(1024 * 512):
                output.write(chunk)
        size = temporary.stat().st_size
        if size != EXPECTED_SIZE:
            raise RuntimeError(f"Ukuran berkas tidak sesuai: {size} byte, diharapkan {EXPECTED_SIZE} byte")
        temporary.replace(destination)
    finally:
        temporary.unlink(missing_ok=True)

    print(f"[OK] Model tersimpan di {destination} ({size / (1024 * 1024):.1f} MB)")
    return destination


def main() -> int:
    parser = argparse.ArgumentParser(description="Unduh bobot CherryPicker untuk FruitVision ID")
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("models/cherrypicker_coffee.pt"),
        help="Path target berkas bobot .pt",
    )
    args = parser.parse_args()
    try:
        ensure_cherrypicker_model(args.output)
        return 0
    except Exception as err:
        print(f"[ERROR] Gagal mengunduh model: {err}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
