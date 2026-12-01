from __future__ import annotations

import cv2
import numpy as np


def perbaiki_citra_grayscale(
    citra_bgr: np.ndarray,
    metode_denoise: str = "median",
) -> tuple[np.ndarray, np.ndarray, dict]:
    hasil = citra_bgr.copy()
    daftar_aksi: list[str] = []

    if metode_denoise == "median":
        hasil = cv2.medianBlur(hasil, 3)
        daftar_aksi.append("Median Filter (3x3)")
    elif metode_denoise == "gaussian":
        hasil = cv2.GaussianBlur(hasil, (3, 3), 0)
        daftar_aksi.append("Gaussian Filter (3x3)")

    citra_abu = cv2.cvtColor(hasil, cv2.COLOR_BGR2GRAY)
    kecerahan = float(np.mean(citra_abu))
    kontras = float(np.std(citra_abu))
    ketajaman = float(cv2.Laplacian(citra_abu, cv2.CV_64F).var())

    if kecerahan < 95 or kecerahan > 175:
        gamma = float(
            np.clip(
                np.log(128.0 / 255.0) / np.log(max(kecerahan, 1.0) / 255.0),
                0.65,
                1.55,
            )
        )
        tabel_lut = np.array(
            [((i / 255.0) ** gamma) * 255 for i in range(256)],
            dtype=np.uint8,
        )
        hasil = cv2.LUT(hasil, tabel_lut)
        daftar_aksi.append(f"Gamma ({gamma:.2f})")

    if kontras < 45:
        lab = cv2.cvtColor(hasil, cv2.COLOR_BGR2LAB)
        kanal_l, kanal_a, kanal_b = cv2.split(lab)
        clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
        hasil = cv2.cvtColor(
            cv2.merge([clahe.apply(kanal_l), kanal_a, kanal_b]),
            cv2.COLOR_LAB2BGR,
        )
        daftar_aksi.append("CLAHE")

    if ketajaman < 100:
        kabur = cv2.GaussianBlur(hasil, (0, 0), 1.5)
        hasil = cv2.addWeighted(hasil, 1.3, kabur, -0.3, 0)
        daftar_aksi.append("Sharpen")

    status = (
        "Diperbaiki: " + ", ".join(daftar_aksi)
        if daftar_aksi
        else "Kualitas gambar sudah baik"
    )
    diagnosis = {
        "kecerahan": round(kecerahan, 1),
        "kontras": round(kontras, 1),
        "ketajaman": round(ketajaman, 1),
        "status": status,
    }
    return hasil, citra_abu, diagnosis
