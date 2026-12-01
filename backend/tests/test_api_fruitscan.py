from __future__ import annotations

from pathlib import Path

from fastapi.testclient import TestClient

from app.utama import buat_aplikasi

AKAR_REPO = Path(__file__).resolve().parents[2]
CONTOH_SATU = AKAR_REPO / "frontend" / "public" / "media" / "contoh_pct" / "contoh_1.jpg"


def test_kesehatan_dan_info_model():
    klien = TestClient(buat_aplikasi())

    res_id = klien.get("/kesehatan")
    assert res_id.status_code == 200
    assert res_id.json()["status"] == "sehat"
    assert res_id.json()["model_siap"] is True

    res_en = klien.get("/health")
    assert res_en.status_code == 200
    assert res_en.json()["status"] == "sehat"

    res_info = klien.get("/api/info-model")
    assert res_info.status_code == 200
    data = res_info.json()
    assert data["nama_model"] == "YOLO26n-seg"
    assert data["ukuran_citra"] == 640
    assert data["ambang_confidence"] == 0.45
    assert data["daftar_kelas"] == ["unripe", "semi_ripe", "ripe", "overripe", "dry"]


def test_deteksi_gambar_contoh_pct_menghasilkan_paritas_notebook():
    klien = TestClient(buat_aplikasi())
    with CONTOH_SATU.open("rb") as berkas:
        res = klien.post(
            "/api/deteksi-gambar",
            files={"gambar": ("contoh_1.jpg", berkas, "image/jpeg")},
            data={"metode_denoise": "median"},
        )

    assert res.status_code == 200
    isi = res.json()
    assert isi["diagnosis"]["kecerahan"] == 110.0
    assert isi["diagnosis"]["kontras"] == 38.2
    assert isi["diagnosis"]["ketajaman"] == 25.1
    assert isi["diagnosis"]["status"] == "Diperbaiki: Median Filter (3x3), CLAHE, Sharpen"

    assert isi["citra_asli"].startswith("data:image/jpeg;base64,")
    assert isi["citra_grayscale"].startswith("data:image/jpeg;base64,")
    assert isi["citra_perbaikan"].startswith("data:image/jpeg;base64,")

    daftar = isi["daftar_objek"]
    assert len(daftar) == 4
    pertama = daftar[0]
    assert pertama["id"] == 1
    assert pertama["objek"] == "Kopi"
    assert pertama["confidence_pct"] == 97.0
    assert pertama["hasil_deteksi"]["RGB"]["kelas_kode"] == "dry"
    assert pertama["hasil_deteksi"]["HSV"]["kelas_kode"] == "unripe"
    assert pertama["hasil_deteksi"]["CIELAB"]["kelas_kode"] == "unripe"
    assert len(pertama["poligon"]) >= 3


def test_deteksi_menolak_berkas_bukan_gambar_dan_kosong():
    klien = TestClient(buat_aplikasi())

    res_kosong = klien.post(
        "/api/deteksi-gambar",
        files={"gambar": ("kosong.jpg", b"", "image/jpeg")},
    )
    assert res_kosong.status_code == 400

    res_bukan_gambar = klien.post(
        "/api/deteksi-gambar",
        files={"gambar": ("catatan.txt", b"bukan gambar", "text/plain")},
    )
    assert res_bukan_gambar.status_code == 400
