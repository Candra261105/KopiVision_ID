from __future__ import annotations

from pydantic import BaseModel


class DiagnosisCitra(BaseModel):
    kecerahan: float
    kontras: float
    ketajaman: float
    status: str


class HasilRuangWarna(BaseModel):
    persentase: dict[str, float]
    kategori_akhir: str
    kelas_kode: str


class TigaRuangWarna(BaseModel):
    RGB: HasilRuangWarna
    HSV: HasilRuangWarna
    CIELAB: HasilRuangWarna


class UkuranCitra(BaseModel):
    width: int
    height: int


class ObjekKopi(BaseModel):
    id: int
    objek: str
    confidence_pct: float
    hasil_deteksi: TigaRuangWarna
    keterangan_objek: list[str]
    verifikasi_pengguna: str
    ukuran_citra: UkuranCitra
    poligon: list[list[float]]


class ResponsDeteksi(BaseModel):
    diagnosis: DiagnosisCitra
    citra_asli: str
    citra_grayscale: str
    citra_perbaikan: str
    daftar_objek: list[ObjekKopi]


class InfoModel(BaseModel):
    nama_model: str
    ukuran_citra: int
    ambang_confidence: float
    daftar_kelas: list[str]
    label_kelas: dict[str, str]


class StatusKesehatan(BaseModel):
    status: str
    model_siap: bool
