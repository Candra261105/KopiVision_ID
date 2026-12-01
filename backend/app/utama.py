from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.konfigurasi import muat_pengaturan
from app.layanan.layanan_deteksi import LayananDeteksiKopi
from app.rute.api import router


def buat_aplikasi() -> FastAPI:
    pengaturan = muat_pengaturan()

    @asynccontextmanager
    async def siklus_hidup(aplikasi: FastAPI):
        aplikasi.state.pengaturan = pengaturan
        aplikasi.state.semafor_deteksi = asyncio.Semaphore(pengaturan.maks_konkurensi)
        aplikasi.state.layanan_deteksi = LayananDeteksiKopi(
            path_model=pengaturan.path_model,
            ukuran_citra=pengaturan.ukuran_citra,
            ambang_confidence=pengaturan.ambang_confidence,
        )
        yield

    aplikasi = FastAPI(
        title="FRUITSCAN API",
        version="1.0.0",
        description="API segmentasi dan analisis kematangan buah kopi berbasis YOLO26n-seg dan OpenCV.",
        lifespan=siklus_hidup,
    )
    aplikasi.state.pengaturan = pengaturan
    aplikasi.state.semafor_deteksi = asyncio.Semaphore(pengaturan.maks_konkurensi)
    aplikasi.state.layanan_deteksi = LayananDeteksiKopi(
        path_model=pengaturan.path_model,
        ukuran_citra=pengaturan.ukuran_citra,
        ambang_confidence=pengaturan.ambang_confidence,
    )

    aplikasi.add_middleware(
        CORSMiddleware,
        allow_origins=list(pengaturan.asal_cors),
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
    )
    aplikasi.include_router(router)
    return aplikasi


app = buat_aplikasi()
