from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

AKAR_BACKEND = Path(__file__).resolve().parent.parent
PATH_MODEL_BAKU = AKAR_BACKEND / "model" / "yolo26n_seg_kopi.pt"


@dataclass(frozen=True)
class PengaturanAplikasi:
    path_model: Path
    ukuran_citra: int
    ambang_confidence: float
    batas_ukuran_mb: int
    asal_cors: tuple[str, ...]
    maks_konkurensi: int


def muat_pengaturan() -> PengaturanAplikasi:
    env_model = os.getenv("FRUITSCAN_MODEL_PATH", "").strip()
    path_model = Path(env_model) if env_model else PATH_MODEL_BAKU
    env_cors = os.getenv("FRUITSCAN_CORS", "").strip()
    asal_cors = (
        tuple(x.strip() for x in env_cors.split(",") if x.strip())
        if env_cors
        else ("http://127.0.0.1:5173", "http://localhost:5173")
    )
    return PengaturanAplikasi(
        path_model=path_model,
        ukuran_citra=640,
        ambang_confidence=0.45,
        batas_ukuran_mb=10,
        asal_cors=asal_cors,
        maks_konkurensi=2,
    )
