from __future__ import annotations

import numpy as np

from app.layanan.perbaikan_citra import perbaiki_citra_grayscale


def test_citra_gelap_memicu_median_dan_gamma():
    citra_gelap = np.full((64, 64, 3), 40, dtype=np.uint8)
    hasil, citra_abu, diagnosis = perbaiki_citra_grayscale(citra_gelap, metode_denoise="median")

    assert hasil.shape == citra_gelap.shape
    assert citra_abu.shape == (64, 64)
    assert diagnosis["kecerahan"] == 40.0
    assert "Median Filter (3x3)" in diagnosis["status"]
    assert "Gamma (" in diagnosis["status"]
    assert float(np.mean(hasil)) > float(np.mean(citra_gelap))


def test_citra_kontras_rendah_memicu_clahe():
    citra_datar = np.full((64, 64, 3), 120, dtype=np.uint8)
    citra_datar[:, :32] = 130
    _, _, diagnosis = perbaiki_citra_grayscale(citra_datar)

    assert diagnosis["kontras"] < 45
    assert "CLAHE" in diagnosis["status"]


def test_citra_buram_memicu_sharpen():
    citra_halus = np.full((64, 64, 3), 130, dtype=np.uint8)
    _, _, diagnosis = perbaiki_citra_grayscale(citra_halus)

    assert diagnosis["ketajaman"] < 100
    assert "Sharpen" in diagnosis["status"]


def test_metode_gaussian_tercatat_di_status():
    citra = np.full((64, 64, 3), 130, dtype=np.uint8)
    _, _, diagnosis = perbaiki_citra_grayscale(citra, metode_denoise="gaussian")

    assert "Gaussian Filter (3x3)" in diagnosis["status"]


def test_citra_tajam_kontras_tinggi_tanpa_denoise_sudah_baik():
    pola = np.full((64, 64, 3), 130, dtype=np.uint8)
    pola[::2, ::2] = 220
    pola[1::2, 1::2] = 40
    _, _, diagnosis = perbaiki_citra_grayscale(pola, metode_denoise="none")

    assert diagnosis["kecerahan"] >= 95
    assert diagnosis["kontras"] >= 45
    assert diagnosis["ketajaman"] >= 100
    assert diagnosis["status"] == "Kualitas gambar sudah baik"
