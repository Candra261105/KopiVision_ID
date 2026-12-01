from __future__ import annotations

import numpy as np

KELAS_KEMATANGAN = ["unripe", "semi_ripe", "ripe", "overripe", "dry"]

LABEL_KEMATANGAN_ID = {
    "unripe": "Mentah (Unripe)",
    "semi_ripe": "Setengah Matang (Semi-Ripe)",
    "ripe": "Matang (Ripe)",
    "overripe": "Lewat Matang (Overripe)",
    "dry": "Kering / Cacat (Dry)",
}

PETA_WARNA_RGB = {
    "unripe": (46, 204, 113),
    "semi_ripe": (241, 196, 15),
    "ripe": (231, 76, 60),
    "overripe": (142, 68, 173),
    "dry": (90, 90, 90),
}


def _hasil_kosong() -> tuple[str, dict[str, float]]:
    return "unripe", {kelas: 0.0 for kelas in KELAS_KEMATANGAN}


def tentukan_kematangan(rasio: dict[str, float]) -> str:
    if rasio["dry"] >= 0.25:
        return "dry"
    if rasio["unripe"] >= 0.70 and (rasio["semi_ripe"] + rasio["ripe"]) < 0.25:
        return "unripe"
    if (rasio["semi_ripe"] + rasio["ripe"]) >= 0.25 and rasio["ripe"] < 0.45 and rasio["overripe"] < 0.25:
        return "semi_ripe"
    if rasio["ripe"] >= 0.45 and rasio["ripe"] >= rasio["overripe"]:
        return "ripe"
    if rasio["overripe"] >= 0.35 or (rasio["ripe"] + rasio["overripe"]) >= 0.50:
        return "overripe"

    return max(["unripe", "semi_ripe", "ripe", "overripe"], key=lambda k: rasio[k])


def analisis_rgb(piksel_rgb: np.ndarray) -> tuple[str, dict[str, float]]:
    if len(piksel_rgb) == 0:
        return _hasil_kosong()

    r = piksel_rgb[:, 0].astype(float)
    g = piksel_rgb[:, 1].astype(float)
    b = piksel_rgb[:, 2].astype(float)
    kecerahan = (r + g + b) / 3.0
    sebaran = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)

    valid = ~((sebaran < 22) & (kecerahan > 185))
    jumlah = max(int(np.sum(valid)), 1)

    m_dry = valid & ((kecerahan < 55) | ((sebaran < 25) & (kecerahan < 95)))
    m_unripe = valid & (~m_dry) & (g > r * 1.05) & (g > b)
    m_semi = valid & (~m_dry) & (~m_unripe) & (r >= g * 0.92) & (g >= r * 0.72) & (r > b * 1.2)
    m_ripe = valid & (~m_dry) & (~m_unripe) & (~m_semi) & (r > g * 1.3) & (r >= 115)
    m_over = valid & (~m_dry) & (~m_unripe) & (~m_semi) & (~m_ripe)

    rasio = {
        "unripe": float(np.sum(m_unripe) / jumlah),
        "semi_ripe": float(np.sum(m_semi) / jumlah),
        "ripe": float(np.sum(m_ripe) / jumlah),
        "overripe": float(np.sum(m_over) / jumlah),
        "dry": float(np.sum(m_dry) / jumlah),
    }
    return tentukan_kematangan(rasio), rasio


def analisis_hsv(piksel_hsv: np.ndarray) -> tuple[str, dict[str, float]]:
    if len(piksel_hsv) == 0:
        return _hasil_kosong()

    h = piksel_hsv[:, 0]
    s = piksel_hsv[:, 1]
    v = piksel_hsv[:, 2]

    valid = ~((s < 35) & (v > 190))
    jumlah = max(int(np.sum(valid)), 1)

    m_dry = valid & ((v < 52) | ((s < 65) & (v < 105)))
    m_unripe = valid & (~m_dry) & (h >= 35) & (h <= 88)
    m_semi = valid & (~m_dry) & (h >= 15) & (h < 35)
    m_ripe = valid & (~m_dry) & ((h < 15) | (h >= 165)) & (v >= 85)
    m_over = valid & (~m_dry) & (~m_unripe) & (~m_semi) & (~m_ripe)

    rasio = {
        "unripe": float(np.sum(m_unripe) / jumlah),
        "semi_ripe": float(np.sum(m_semi) / jumlah),
        "ripe": float(np.sum(m_ripe) / jumlah),
        "overripe": float(np.sum(m_over) / jumlah),
        "dry": float(np.sum(m_dry) / jumlah),
    }
    return tentukan_kematangan(rasio), rasio


def analisis_lab(piksel_lab: np.ndarray) -> tuple[str, dict[str, float]]:
    if len(piksel_lab) == 0:
        return _hasil_kosong()

    l = piksel_lab[:, 0].astype(float)
    a = piksel_lab[:, 1].astype(float)
    b = piksel_lab[:, 2].astype(float)

    valid = ~((l > 185) & (np.abs(a - 128) < 12) & (np.abs(b - 128) < 12))
    jumlah = max(int(np.sum(valid)), 1)

    m_dry = valid & ((l < 52) | ((np.abs(a - 128) < 12) & (np.abs(b - 128) < 15) & (l < 95)))
    m_unripe = valid & (~m_dry) & (a < 124)
    m_semi = valid & (~m_dry) & (a >= 124) & (a <= 143) & (b > 132)
    m_ripe = valid & (~m_dry) & (a > 143) & (l >= 75)
    m_over = valid & (~m_dry) & (~m_unripe) & (~m_semi) & (~m_ripe)

    rasio = {
        "unripe": float(np.sum(m_unripe) / jumlah),
        "semi_ripe": float(np.sum(m_semi) / jumlah),
        "ripe": float(np.sum(m_ripe) / jumlah),
        "overripe": float(np.sum(m_over) / jumlah),
        "dry": float(np.sum(m_dry) / jumlah),
    }
    return tentukan_kematangan(rasio), rasio
