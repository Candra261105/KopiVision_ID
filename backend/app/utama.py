from __future__ import annotations

import asyncio
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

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

    asal_diizinkan = list(pengaturan.asal_cors)
    if "*" not in asal_diizinkan:
        asal_diizinkan.append("*")

    aplikasi.add_middleware(
        CORSMiddleware,
        allow_origins=asal_diizinkan,
        allow_credentials=False,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
    )
    aplikasi.include_router(router)

    folder_frontend = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "static"))
    if os.path.exists(folder_frontend):
        folder_assets = os.path.join(folder_frontend, "assets")
        if os.path.exists(folder_assets):
            aplikasi.mount("/assets", StaticFiles(directory=folder_assets), name="assets")

        @aplikasi.get("/{full_path:path}")
        async def sajikan_frontend(full_path: str):
            file_target = os.path.join(folder_frontend, full_path)
            if full_path and os.path.isfile(file_target):
                return FileResponse(file_target)
            return FileResponse(os.path.join(folder_frontend, "index.html"))

    return aplikasi


app = buat_aplikasi()
