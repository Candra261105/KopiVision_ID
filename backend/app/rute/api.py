from __future__ import annotations

import asyncio
from typing import Any

import anyio
from fastapi import APIRouter, File, Form, HTTPException, Request, UploadFile

from app.layanan.analisis_warna import KELAS_KEMATANGAN, LABEL_KEMATANGAN_ID
from app.skema.deteksi import InfoModel, ResponsDeteksi, StatusKesehatan

try:
    import spaces

    dekorator_gpu = spaces.GPU(duration=30)
except ImportError:

    def dekorator_gpu(fungsi):
        return fungsi


@dekorator_gpu
def _jalankan_deteksi_sinkron(
    layanan: Any, isi_file: bytes, metode_denoise: str
) -> dict[str, Any]:
    return layanan.deteksi_dari_bytes(isi_file, metode_denoise)


router = APIRouter()
METODE_DENOISE_VALID = {"median", "gaussian", "none"}


@router.get("/kesehatan", response_model=StatusKesehatan)
@router.get("/health", response_model=StatusKesehatan)
async def cek_kesehatan(request: Request) -> StatusKesehatan:
    layanan = getattr(request.app.state, "layanan_deteksi", None)
    return StatusKesehatan(status="sehat", model_siap=layanan is not None)


@router.get("/api/info-model", response_model=InfoModel)
async def info_model(request: Request) -> InfoModel:
    pengaturan = request.app.state.pengaturan
    return InfoModel(
        nama_model="YOLO26n-seg",
        ukuran_citra=pengaturan.ukuran_citra,
        ambang_confidence=pengaturan.ambang_confidence,
        daftar_kelas=KELAS_KEMATANGAN,
        label_kelas=LABEL_KEMATANGAN_ID,
    )


@router.post("/api/deteksi-gambar", response_model=ResponsDeteksi)
async def deteksi_gambar(
    request: Request,
    gambar: UploadFile = File(...),
    metode_denoise: str = Form("median"),
) -> ResponsDeteksi:
    if metode_denoise not in METODE_DENOISE_VALID:
        raise HTTPException(
            status_code=400,
            detail="Metode denoise tidak dikenal. Pilih median, gaussian, atau none.",
        )

    pengaturan = request.app.state.pengaturan
    batas_byte = pengaturan.batas_ukuran_mb * 1024 * 1024

    if gambar.content_type and not gambar.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Berkas unggahan harus berupa gambar.")

    isi_file = await gambar.read()
    if not isi_file:
        raise HTTPException(status_code=400, detail="Berkas gambar tidak boleh kosong.")
    if len(isi_file) > batas_byte:
        raise HTTPException(
            status_code=400,
            detail=f"Ukuran berkas melebihi batas {pengaturan.batas_ukuran_mb} MB.",
        )

    layanan = request.app.state.layanan_deteksi
    semafor: asyncio.Semaphore = request.app.state.semafor_deteksi

    async with semafor:
        try:
            hasil = await anyio.to_thread.run_sync(
                _jalankan_deteksi_sinkron, layanan, isi_file, metode_denoise
            )
        except ValueError as err:
            raise HTTPException(status_code=400, detail=str(err)) from err

    return ResponsDeteksi(**hasil)
