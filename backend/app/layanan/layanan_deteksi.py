from __future__ import annotations

import base64
from pathlib import Path

import cv2
import numpy as np
from ultralytics import YOLO

from app.layanan.analisis_warna import (
    LABEL_KEMATANGAN_ID,
    analisis_hsv,
    analisis_lab,
    analisis_rgb,
)
from app.layanan.perbaikan_citra import perbaiki_citra_grayscale


def _encode_jpeg_data_url(citra_bgr: np.ndarray) -> str:
    berhasil, buffer = cv2.imencode(".jpg", citra_bgr, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
    if not berhasil:
        raise ValueError("Gagal mengodekan gambar ke JPEG")
    b64 = base64.b64encode(buffer.tobytes()).decode("ascii")
    return f"data:image/jpeg;base64,{b64}"


def _buat_entry_ruang(kelas_kode: str, rasio: dict[str, float]) -> dict:
    return {
        "persentase": {k: round(v * 100, 1) for k, v in rasio.items()},
        "kategori_akhir": LABEL_KEMATANGAN_ID[kelas_kode],
        "kelas_kode": kelas_kode,
    }


def proses_buah_terdeteksi(hasil_yolo, citra_perbaikan_bgr: np.ndarray) -> list[dict]:
    tinggi, lebar = citra_perbaikan_bgr.shape[:2]
    luas_total = max(tinggi * lebar, 1)

    citra_rgb = cv2.cvtColor(citra_perbaikan_bgr, cv2.COLOR_BGR2RGB)
    citra_hsv = cv2.cvtColor(citra_perbaikan_bgr, cv2.COLOR_BGR2HSV)
    citra_lab = cv2.cvtColor(citra_perbaikan_bgr, cv2.COLOR_BGR2LAB)

    deteksi_valid: list[dict] = []
    if hasil_yolo.masks is not None and hasil_yolo.boxes is not None:
        for idx, poligon_xy in enumerate(hasil_yolo.masks.xy):
            if len(poligon_xy) < 3:
                continue
            mask_u8 = np.zeros((tinggi, lebar), dtype=np.uint8)
            cv2.fillPoly(mask_u8, [np.round(poligon_xy).astype(np.int32)], 1)
            deteksi_valid.append(
                {
                    "poligon_xy": poligon_xy,
                    "mask": mask_u8,
                    "conf": float(hasil_yolo.boxes.conf[idx]),
                }
            )

    kernel_erosi = np.ones((3, 3), np.uint8)
    kernel_dilasi = np.ones((9, 9), np.uint8)

    daftar_objek: list[dict] = []
    for i, det in enumerate(deteksi_valid):
        poligon_xy = det["poligon_xy"]
        mask_u8 = det["mask"]

        terkikis = cv2.erode(mask_u8, kernel_erosi, iterations=1)
        target = (terkikis > 0) if np.any(terkikis > 0) else (mask_u8 > 0)

        kelas_rgb, rasio_rgb = analisis_rgb(citra_rgb[target])
        kelas_hsv, rasio_hsv = analisis_hsv(citra_hsv[target])
        kelas_lab, rasio_lab = analisis_lab(citra_lab[target])

        luas_piksel = int(np.sum(mask_u8))
        menyentuh_tepi = bool(
            np.any(poligon_xy[:, 0] <= 4)
            or np.any(poligon_xy[:, 0] >= lebar - 4)
            or np.any(poligon_xy[:, 1] <= 4)
            or np.any(poligon_xy[:, 1] >= tinggi - 4)
        )
        objek_kecil = (luas_piksel / luas_total) < 0.01

        terdilasi = cv2.dilate(mask_u8, kernel_dilasi, iterations=1)
        tetangga = [
            j + 1
            for j, lain in enumerate(deteksi_valid)
            if i != j and np.any((terdilasi > 0) & (lain["mask"] > 0))
        ]
        berdekatan = len(tetangga) > 0

        keterangan: list[str] = []
        if menyentuh_tepi:
            keterangan.append("Objek menyentuh tepi")
        if objek_kecil:
            keterangan.append("Objek kecil")
        if berdekatan:
            keterangan.append(f"Objek berdekatan (#{', #'.join(map(str, tetangga))})")
        if not keterangan:
            keterangan.append("Objek utuh & terpisah jelas")

        perlu_verifikasi = (
            menyentuh_tepi
            or objek_kecil
            or berdekatan
            or ("dry" in (kelas_rgb, kelas_hsv, kelas_lab))
        )

        daftar_objek.append(
            {
                "id": i + 1,
                "objek": "Kopi",
                "confidence_pct": round(det["conf"] * 100, 1),
                "hasil_deteksi": {
                    "RGB": _buat_entry_ruang(kelas_rgb, rasio_rgb),
                    "HSV": _buat_entry_ruang(kelas_hsv, rasio_hsv),
                    "CIELAB": _buat_entry_ruang(kelas_lab, rasio_lab),
                },
                "keterangan_objek": keterangan,
                "verifikasi_pengguna": (
                    "Perlu verifikasi lanjutan oleh pengguna"
                    if perlu_verifikasi
                    else "Objek jelas, siap diproses"
                ),
                "ukuran_citra": {"width": lebar, "height": tinggi},
                "poligon": np.round(poligon_xy, 1).tolist(),
            }
        )

    return daftar_objek


class LayananDeteksiKopi:
    def __init__(
        self,
        path_model: Path,
        ukuran_citra: int = 640,
        ambang_confidence: float = 0.45,
    ) -> None:
        self.path_model = path_model
        self.ukuran_citra = ukuran_citra
        self.ambang_confidence = ambang_confidence
        if not self.path_model.exists():
            raise FileNotFoundError(f"Berkas model tidak ditemukan: {self.path_model}")
        self.model = YOLO(str(self.path_model))

    def deteksi_dari_bytes(self, isi_file: bytes, metode_denoise: str = "median") -> dict:
        if not isi_file:
            raise ValueError("Berkas gambar kosong.")

        array_bytes = np.frombuffer(isi_file, dtype=np.uint8)
        citra_bgr = cv2.imdecode(array_bytes, cv2.IMREAD_COLOR)
        if citra_bgr is None or citra_bgr.size == 0:
            raise ValueError("Berkas bukan gambar yang valid atau tidak dapat dibaca.")

        citra_perbaikan, citra_abu, diagnosis = perbaiki_citra_grayscale(
            citra_bgr, metode_denoise=metode_denoise
        )
        hasil_yolo = self.model.predict(
            source=citra_perbaikan,
            imgsz=self.ukuran_citra,
            conf=self.ambang_confidence,
            device="cpu",
            verbose=False,
        )[0]

        daftar_objek = proses_buah_terdeteksi(hasil_yolo, citra_perbaikan)
        citra_abu_bgr = cv2.cvtColor(citra_abu, cv2.COLOR_GRAY2BGR)

        return {
            "diagnosis": diagnosis,
            "citra_asli": _encode_jpeg_data_url(citra_bgr),
            "citra_grayscale": _encode_jpeg_data_url(citra_abu_bgr),
            "citra_perbaikan": _encode_jpeg_data_url(citra_perbaikan),
            "daftar_objek": daftar_objek,
        }
