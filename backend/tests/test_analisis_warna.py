from __future__ import annotations

import cv2
import numpy as np

from app.layanan.analisis_warna import (
    KELAS_KEMATANGAN,
    LABEL_KEMATANGAN_ID,
    PETA_WARNA_RGB,
    analisis_hsv,
    analisis_lab,
    analisis_rgb,
    tentukan_kematangan,
)


def _konversi_warna(rgb_triplet: list[int]):
    patch = np.array([[rgb_triplet]], dtype=np.uint8)
    bgr = cv2.cvtColor(patch, cv2.COLOR_RGB2BGR)
    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV).reshape(-1, 3)
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB).reshape(-1, 3)
    return patch.reshape(-1, 3), hsv, lab


def test_konstanta_kelas_dan_label():
    assert KELAS_KEMATANGAN == ["unripe", "semi_ripe", "ripe", "overripe", "dry"]
    assert set(LABEL_KEMATANGAN_ID.keys()) == set(KELAS_KEMATANGAN)
    assert set(PETA_WARNA_RGB.keys()) == set(KELAS_KEMATANGAN)


def test_input_kosong_kembali_unripe_nol():
    kosong = np.empty((0, 3), dtype=np.uint8)
    for fn in (analisis_rgb, analisis_hsv, analisis_lab):
        kelas, rasio = fn(kosong)
        assert kelas == "unripe"
        assert all(v == 0.0 for v in rasio.values())


def test_klasifikasi_hijau_unripe_ketiga_ruang():
    rgb, hsv, lab = _konversi_warna([40, 175, 45])
    assert analisis_rgb(rgb)[0] == "unripe"
    assert analisis_hsv(hsv)[0] == "unripe"
    assert analisis_lab(lab)[0] == "unripe"


def test_klasifikasi_merah_ripe_ketiga_ruang():
    rgb, hsv, lab = _konversi_warna([205, 35, 35])
    assert analisis_rgb(rgb)[0] == "ripe"
    assert analisis_hsv(hsv)[0] == "ripe"
    assert analisis_lab(lab)[0] == "ripe"


def test_klasifikasi_kuning_semi_ripe_ketiga_ruang():
    rgb, hsv, lab = _konversi_warna([225, 165, 30])
    assert analisis_rgb(rgb)[0] == "semi_ripe"
    assert analisis_hsv(hsv)[0] == "semi_ripe"
    assert analisis_lab(lab)[0] == "semi_ripe"


def test_klasifikasi_gelap_dry_ketiga_ruang():
    rgb, hsv, lab = _konversi_warna([35, 32, 30])
    assert analisis_rgb(rgb)[0] == "dry"
    assert analisis_hsv(hsv)[0] == "dry"
    assert analisis_lab(lab)[0] == "dry"


def test_klasifikasi_ungu_gelap_overripe_ketiga_ruang():
    rgb, hsv, lab = _konversi_warna([82, 42, 70])
    assert analisis_rgb(rgb)[0] == "overripe"
    assert analisis_hsv(hsv)[0] == "overripe"
    assert analisis_lab(lab)[0] == "overripe"


def test_aturan_tentukan_kematangan_sesuai_notebook():
    assert tentukan_kematangan({"unripe": 0.70, "semi_ripe": 0.0, "ripe": 0.0, "overripe": 0.0, "dry": 0.30}) == "dry"
    assert tentukan_kematangan({"unripe": 0.75, "semi_ripe": 0.15, "ripe": 0.05, "overripe": 0.05, "dry": 0.0}) == "unripe"
    assert tentukan_kematangan({"unripe": 0.40, "semi_ripe": 0.30, "ripe": 0.20, "overripe": 0.10, "dry": 0.0}) == "semi_ripe"
    assert tentukan_kematangan({"unripe": 0.10, "semi_ripe": 0.10, "ripe": 0.50, "overripe": 0.30, "dry": 0.0}) == "ripe"
    assert tentukan_kematangan({"unripe": 0.10, "semi_ripe": 0.10, "ripe": 0.30, "overripe": 0.50, "dry": 0.0}) == "overripe"
