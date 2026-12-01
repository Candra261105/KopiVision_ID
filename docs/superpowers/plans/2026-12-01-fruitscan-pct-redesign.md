# Rencana Implementasi FRUITSCAN (Transformasi PROGRES PROYEK PCT)

> **Untuk agen pelaksana:** Ikuti setiap tugas secara berurutan. Gunakan konvensi TDD (tulis uji gagal terlebih dahulu, implementasikan kode minimal hingga lolos, lalu commit). Seluruh nama class, fungsi, komponen, variabel, parameter, dan CSS class wajib menggunakan Bahasa Indonesia yang umum, ringkas, dan natural.

**Tujuan:** Mengganti total pipeline deteksi dan antarmuka `KopiVision_ID` menjadi sistem **FRUITSCAN** (`YOLO26n-seg` + perbaikan citra grayscale + analisis 3 ruang warna RGB/HSV/CIELAB + UI/UX 6 layar `ui_ux_design/1.jpg`–`6.jpg`).

**Arsitektur:** Backend FastAPI ringkas di `backend/app/` (`utama.py`, `konfigurasi.py`, `skema/deteksi.py`, `layanan/perbaikan_citra.py`, `layanan/analisis_warna.py`, `layanan/layanan_deteksi.py`, `rute/api.py`, plus shim `main.py` agar `run_backend.cmd` tetap kompatibel). Frontend React + Vite + TypeScript di `frontend/src/` dengan komponen dan data berbahasa Indonesia, ikon/logo/ilustrasi SVG vektor, poligon segmentasi interaktif, serta modal informasi ringkas.

**Teknologi:** Python 3.11 (`.venv\Scripts\python.exe`, `fastapi`, `ultralytics 8.4.215`, `opencv-python`, `numpy`, `pytest`), React 19, TypeScript 7, Vite 8, Vitest 5.

**Prasyarat:** Jangan menyentuh file untracked pra-ada di luar perubahan ini (`research/fetch_and_verify_35_test_images.py`, `research/fetch_remaining_test_images.py`, `research/generate_35_classes_test_report.py`, `test_images_35_classes/`). Sumber `PROGRES PROYEK PCT` berada di `C:\Users\dragon\AppData\Local\Temp\antigravity\progres_pct\PROGRES PROYEK PCT`.

---

### Tugas 1: Salin Model YOLO26n-seg & Siapkan Contoh Foto Uji PCT

**File:**
- Buat: `backend/model/yolo26n_seg_kopi.pt`
- Buat: `frontend/public/media/contoh_pct/contoh_1.jpg`
- Buat: `frontend/public/media/contoh_pct/contoh_2.jpg`
- Buat: `frontend/public/media/contoh_pct/contoh_3.jpg`
- Buat: `frontend/public/media/contoh_pct/contoh_4.jpg`
- Ubah: `backend/requirements.txt` (tambahkan `opencv-python-headless` / `numpy` jika belum tercantum)

**Langkah 1: Salin bobot model dan 4 foto uji representatif dari dataset test PCT**
Jalankan PowerShell untuk menyalin:
- `C:\Users\dragon\AppData\Local\Temp\antigravity\progres_pct\PROGRES PROYEK PCT\runs\segment\coffee_seg\yolo26n_seg_640px\weights\best.pt` -> `backend/model/yolo26n_seg_kopi.pt`
- 4 foto uji dari `C:\Users\dragon\AppData\Local\Temp\antigravity\progres_pct\PROGRES PROYEK PCT\coffee_fruit_dataset\test\images\` (pilih yang mencakup campuran matang/mentah/kering, misalnya `IMG_20230824_105537_jpg.rf.ddba6b8eb2d48a915d4531be17be27bf.jpg` yang dipakai di Cell 33 notebook dan 3 foto beragam lainnya) -> `frontend/public/media/contoh_pct/contoh_1.jpg` s.d. `contoh_4.jpg`.

**Langkah 2: Verifikasi file model bisa dimuat oleh `.venv\Scripts\python.exe`**
```powershell
& ".venv\Scripts\python.exe" -c "from ultralytics import YOLO; m=YOLO('backend/model/yolo26n_seg_kopi.pt'); print(m.task, m.names)"
```
Hasil yang diharapkan: `segment {0: 'kopi'}`.

**Langkah 3: Pastikan `backend/requirements.txt` mencakup dependensi aktual**
Tambahkan `opencv-python>=4.9` dan `numpy>=1.26` ke `backend/requirements.txt` (tanpa menghapus library inti FastAPI/pytest/ultralytics).

**Langkah 4: Commit**
```powershell
git add backend/model/yolo26n_seg_kopi.pt frontend/public/media/contoh_pct backend/requirements.txt
git commit -m "chore: tambah model yolo26n-seg kopi dan foto contoh uji pct"
```

---

### Tugas 2: Modul Perbaikan Citra Grayscale (`perbaikan_citra.py`)

**File:**
- Buat: `backend/app/layanan/__init__.py`
- Buat: `backend/app/layanan/perbaikan_citra.py`
- Buat: `backend/tests/test_perbaikan_citra.py`

**Langkah 1: Tulis uji gagal terlebih dahulu di `backend/tests/test_perbaikan_citra.py`**
Uji harus memverifikasi paritas persis terhadap `enhance_image_with_grayscale` (Cell 24 notebook):
1. Citra gelap (`nilai mean <= 70`) memicu `Median Filter (3x3)`, `Gamma (< 1.0)`, dan mengembalikan `status` diawali `"Diperbaiki: "`.
2. Citra kontras rendah (`std < 45`) memicu `CLAHE`.
3. Citra buram (`Laplacian.var() < 100`) memicu `Sharpen`.
4. Parameter `metode_denoise="gaussian"` memicu `"Gaussian Filter (3x3)"`.
5. Output mengembalikan `(citra_perbaikan_bgr, citra_grayscale, diagnosis_dict)` dengan `diagnosis_dict` berisi kunci `kecerahan`, `kontras`, `ketajaman`, `status`.

**Langkah 2: Jalankan pytest dan pastikan gagal**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests/test_perbaikan_citra.py -v
```

**Langkah 3: Implementasikan `backend/app/layanan/perbaikan_citra.py`**
```python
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
            [((i / 255.0) ** gamma) * 255 for i in range(256)], dtype=np.uint8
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
```

**Langkah 4: Jalankan pytest dan pastikan lolos**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests/test_perbaikan_citra.py -v
```

**Langkah 5: Commit**
```powershell
git add backend/app/layanan/__init__.py backend/app/layanan/perbaikan_citra.py backend/tests/test_perbaikan_citra.py
git commit -m "feat(backend): tambah layanan perbaikan citra grayscale sesuai notebook pct"
```

---

### Tugas 3: Modul Analisis 3 Ruang Warna (`analisis_warna.py`)

**File:**
- Buat: `backend/app/layanan/analisis_warna.py`
- Buat: `backend/tests/test_analisis_warna.py`

**Langkah 1: Tulis uji gagal di `backend/tests/test_analisis_warna.py`**
Uji paritas persis terhadap Cell 26–28 notebook:
1. Input piksel kosong mengembalikan `("unripe", {kelas: 0.0})`.
2. Piksel hijau cerah (`RGB ~ [40, 175, 45]`, dikonversi ke HSV/LAB OpenCV) diklasifikasikan `"unripe"` di RGB, HSV, dan CIELAB.
3. Piksel merah matang (`RGB ~ [205, 35, 35]`) diklasifikasikan `"ripe"` di ketiga ruang warna.
4. Piksel kuning-jingga (`RGB ~ [225, 165, 30]`) diklasifikasikan `"semi_ripe"`.
5. Piksel gelap kusam (`RGB ~ [35, 32, 30]`) diklasifikasikan `"dry"`.
6. Piksel merah gelap keunguan (`RGB ~ [110, 40, 65]`) diklasifikasikan `"overripe"`.
7. Uji batas `tentukan_kematangan`: `dry >= 0.25` selalu menang; `unripe >= 0.70` dan `semi_ripe + ripe < 0.25` -> `unripe`.

**Langkah 2: Jalankan pytest dan pastikan gagal**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests/test_analisis_warna.py -v
```

**Langkah 3: Implementasikan `backend/app/layanan/analisis_warna.py`**
- Ekspor konstanta:
  - `KELAS_KEMATANGAN = ["unripe", "semi_ripe", "ripe", "overripe", "dry"]`
  - `LABEL_KEMATANGAN_ID = {"unripe": "Mentah (Unripe)", "semi_ripe": "Setengah Matang (Semi-Ripe)", "ripe": "Matang (Ripe)", "overripe": "Lewat Matang (Overripe)", "dry": "Kering / Cacat (Dry)"}`
  - `PETA_WARNA_RGB = {"unripe": (46, 204, 113), "semi_ripe": (241, 196, 15), "ripe": (231, 76, 60), "overripe": (142, 68, 173), "dry": (90, 90, 90)}`
- Implementasikan `tentukan_kematangan(rasio)`, `analisis_rgb(piksel_rgb)`, `analisis_hsv(piksel_hsv)`, `analisis_lab(piksel_lab)` dengan rumus dan threshold identik persis Cell 27–28 notebook.

**Langkah 4: Jalankan pytest dan pastikan lolos**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests/test_analisis_warna.py -v
```

**Langkah 5: Commit**
```powershell
git add backend/app/layanan/analisis_warna.py backend/tests/test_analisis_warna.py
git commit -m "feat(backend): tambah analisis warna rgb hsv cielab dan aturan kematangan"
```

---

### Tugas 4: Konfigurasi, Skema Pydantic, Layanan Deteksi & API (`api.py`, `utama.py`)

**File:**
- Buat: `backend/app/konfigurasi.py`
- Buat: `backend/app/skema/__init__.py`
- Buat: `backend/app/skema/deteksi.py`
- Buat: `backend/app/layanan/layanan_deteksi.py`
- Buat: `backend/app/rute/__init__.py`
- Buat: `backend/app/rute/api.py`
- Buat: `backend/app/utama.py`
- Ubah: `backend/app/main.py` (menjadi shim tipis ke `app.utama`)
- Buat: `backend/tests/test_api_fruitscan.py`

**Langkah 1: Tulis uji gagal di `backend/tests/test_api_fruitscan.py`**
Gunakan `fastapi.testclient.TestClient` dengan `buat_aplikasi()` (dan uji nyata memakai `frontend/public/media/contoh_pct/contoh_1.jpg`):
1. `GET /kesehatan` dan `GET /health` mengembalikan HTTP 200 dengan `status="sehat"` dan `model_siap=True`.
2. `GET /api/info-model` mengembalikan nama model `YOLO26n-seg`, `imgsz=640`, `ambang_confidence=0.45`, daftar 5 kelas kematangan.
3. `POST /api/deteksi-gambar` dengan `contoh_1.jpg` mengembalikan HTTP 200, `diagnosis` (`kecerahan`, `kontras`, `ketajaman`, `status`), 3 gambar base64 JPEG (`citra_asli`, `citra_grayscale`, `citra_perbaikan`), serta `daftar_objek` (`id`, `objek="Kopi"`, `confidence_pct`, `hasil_deteksi` berisi `RGB`/`HSV`/`CIELAB`, `keterangan_objek`, `verifikasi_pengguna`, `ukuran_citra`, `poligon`).
4. `POST /api/deteksi-gambar` menolak file bukan gambar (HTTP 400) dan file kosong (HTTP 400).

**Langkah 2: Jalankan pytest dan pastikan gagal**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests/test_api_fruitscan.py -v
```

**Langkah 3: Implementasikan modul konfigurasi, skema, layanan deteksi, rute, dan aplikasi utama**
- `backend/app/konfigurasi.py`: `PengaturanAplikasi` (`dataclass`) memuat `path_model` (`backend/model/yolo26n_seg_kopi.pt` atau env `FRUITSCAN_MODEL_PATH`), `ukuran_citra=640`, `ambang_confidence=0.45`, `batas_ukuran_mb=10`, `asal_cors=("http://127.0.0.1:5173", "http://localhost:5173")`, `maks_konkurensi=2`.
- `backend/app/skema/deteksi.py`: Model Pydantic berbahasa Indonesia (`DiagnosisCitra`, `HasilRuangWarna`, `TigaRuangWarna`, `UkuranCitra`, `ObjekKopi`, `ResponsDeteksi`, `InfoModel`, `StatusKesehatan`).
- `backend/app/layanan/layanan_deteksi.py`: Class `LayananDeteksiKopi`:
  - Memuat `YOLO(str(path_model))` saat startup.
  - Metode `deteksi_dari_bytes(isi_file: bytes, metode_denoise: str = "median")`:
    - Decode bytes ke `citra_bgr` (`cv2.imdecode`), validasi tidak kosong.
    - Jalankan `perbaiki_citra_grayscale(citra_bgr, metode_denoise)`.
    - Jalankan `model.predict(source=citra_perbaikan, imgsz=640, conf=0.45, device="cpu", verbose=False)[0]`.
    - Jalankan `proses_buah_terdeteksi(hasil, citra_perbaikan)`: erosi `3x3` 1 iterasi, analisis RGB/HSV/CIELAB, cek `menyentuh_tepi` (`<=4px`), `objek_kecil` (`<0.01 * luas_total`), `berdekatan` (dilasi `9x9`), `verifikasi_pengguna`.
    - Encode `citra_asli`, `citra_grayscale` (dikonversi ke BGR), dan `citra_perbaikan` ke data URL JPEG base64 (`data:image/jpeg;base64,...`).
- `backend/app/rute/api.py`: Router `GET /kesehatan`, `GET /health`, `GET /api/info-model`, `POST /api/deteksi-gambar` (parameter `gambar: UploadFile`, `metode_denoise: str = Form("median")`). Batas ukuran unggah `10 MB`, eksekusi inferensi di `anyio.to_thread.run_sync` dengan `asyncio.Semaphore`.
- `backend/app/utama.py`: `buat_aplikasi()` & `app = buat_aplikasi()`.
- `backend/app/main.py`: `from app.utama import app, buat_aplikasi`.

**Langkah 4: Jalankan pytest dan verifikasi paritas angka dengan notebook**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests/test_api_fruitscan.py -v
```

**Langkah 5: Hapus modul & tes backend lama yang tidak dipakai lagi**
Hapus folder/file lama di `backend/app/` (`api/`, `inference/`, `schemas/`, `services/`, `config.py`) dan tes lama di `backend/tests/` agar hanya tersisa 3 berkas uji FRUITSCAN (`test_perbaikan_citra.py`, `test_analisis_warna.py`, `test_api_fruitscan.py`). Jalankan ulang seluruh pytest backend:
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests -v
```
Harus semua hijau (pass 100%).

**Langkah 6: Commit**
```powershell
git add -A backend
git commit -m "feat(backend): terapkan pipeline fruitscan yolo26n-seg dan bersihkan modul lama"
```

---

### Tugas 5: Persiapan Media & Identitas Dasar Frontend (`index.html`, `package.json`, `gaya.css`, `kontenFruitscan.ts`)

**File:**
- Ubah: `frontend/package.json` (ganti `"name"` jadi `"fruitscan-frontend"`)
- Ubah: `frontend/index.html` (judul `FRUITSCAN — Deteksi Warna & Kematangan Buah Kopi`, font Google `Plus Jakarta Sans` + `JetBrains Mono`, theme-color `#EBF4D7`)
- Ubah: `frontend/vite.config.ts` (tambahkan proxy `/api` dan `/kesehatan` ke `http://127.0.0.1:8000` opsional agar mulus di dev, tetap dukung `VITE_API_URL`)
- Buat: `frontend/src/tipe.ts`
- Buat: `frontend/src/data/kontenFruitscan.ts`
- Buat: `frontend/src/gaya.css`
- Buat: `frontend/src/api.ts`
- Buat: `frontend/src/api.test.ts`

**Langkah 1: Siapkan foto referensi mockup dari aset lokal terverifikasi**
Periksa kecocokan foto di `frontend/public/media/` (`hero/`, `phases/`, `samples/`, `beans/`, `contoh_pct/`) untuk 6 bagian UI:
- Hero (`1.jpg` style): `/media/hero/hero-1.jpg` atau `/media/beans/bean-1.webp` — jika perlu foto biji kopi di atas daun hijau agar lebih mendekati `1.jpg`, siapkan/komposisikan foto hero bersih di `frontend/public/media/fruitscan/hero-kopi.jpg` (atau pakai `/media/hero/hero-2.jpg` / `/media/phases/action-view.jpg` yang paling dekat nuansa daun + biji/ceri gelap). Pastikan semua gambar berada di `frontend/public/media/` tanpa link eksternal!
- `Kopi Arabika` (`2.jpg`): `/media/hero/hero-4.jpg` (biji kopi Arabika sangrai).
- `5 Fase Buah Kopi` (`6.jpg`): `ripe.jpg`, `semi_ripe.jpg`, `overripe.jpg`, `unripe.jpg`, dan `contoh_pct/contoh_4.jpg` (atau foto ceri kering `overripe`/`dry`).
- `Deteksi Buah` (`3.jpg`): `/media/contoh_pct/contoh_1.jpg` (ceri hijau-merah pada ranting kopi, sangat mirip `3.jpg`).
- `Tentang Kami` (`5.jpg`): `/media/phases/action-view.jpg` (ranting ceri hijau dan merah berlatar langit cerah, sangat mirip `5.jpg`).

**Langkah 2: Tulis `frontend/src/tipe.ts` & `frontend/src/api.ts` + uji gagal `frontend/src/api.test.ts`**
`frontend/src/tipe.ts` mendefinisikan tipe berbahasa Indonesia:
- `KodeKelasKematangan = "unripe" | "semi_ripe" | "ripe" | "overripe" | "dry"`
- `RuangWarna = "RGB" | "HSV" | "CIELAB"`
- `JenisTampilanCitra = "citra_perbaikan" | "citra_asli" | "citra_grayscale"`
- `DiagnosisCitra`, `HasilRuangWarna`, `ObjekKopi`, `ResponsDeteksi`, `ItemInfoModal`, `DataFaseKopi`, `DataAnggota`
`frontend/src/api.ts` menyediakan `deteksiGambar(berkas: File, metodeDenoise?: string): Promise<ResponsDeteksi>` dan `deteksiDariUrlContoh(urlGambar: string, namaBerkas: string, metodeDenoise?: string): Promise<ResponsDeteksi>` plus helper `ambilLabelSingkat(kode)` dan `WARNA_KELAS`.
Tulis `frontend/src/api.test.ts` menguji pemetaan warna kelas, fallback error pesan Bahasa Indonesia saat server gagal, dan pengiriman `FormData` dengan field `gambar` + `metode_denoise`.

**Langkah 3: Jalankan vitest dan pastikan gagal**
```powershell
cmd /c npm --prefix frontend test
```

**Langkah 4: Implementasikan `tipe.ts`, `api.ts`, `kontenFruitscan.ts`, `gaya.css`, `index.html`, `vite.config.ts`**
Pastikan `gaya.css` berisi token warna sesuai `1.jpg`–`6.jpg`:
- `--warna-krem-hijau: #EBF4D7`
- `--warna-hijau-tua: #1B5E27`
- `--warna-hijau-limau: #74CE20`
- `--warna-hijau-zaitun: #5F7D2C`
- `--warna-kartu-anggota: #B5CE74`
- `--warna-putih: #FFFFFF`
- `--warna-teks-gelap: #1A2E19`
- Gaya responsif mobile + `@media (prefers-reduced-motion: reduce)` menonaktifkan transisi/parallax.

**Langkah 5: Jalankan vitest dan pastikan lolos**
```powershell
cmd /c npm --prefix frontend test
```

**Langkah 6: Commit**
```powershell
git add frontend/package.json frontend/index.html frontend/vite.config.ts frontend/src/tipe.ts frontend/src/api.ts frontend/src/api.test.ts frontend/src/data/kontenFruitscan.ts frontend/src/gaya.css
git commit -m "feat(frontend): tambah token gaya fruitscan konten dan klien api deteksi"
```

---

### Tugas 6: Aset SVG Vektor & Komponen Seksi Statis (`1.jpg`, `2.jpg`, `4.jpg`, `5.jpg`, `6.jpg`)

**File:**
- Buat: `frontend/src/komponen/IkonVektor.tsx`
- Buat: `frontend/src/komponen/BilahNavigasi.tsx`
- Buat: `frontend/src/komponen/BagianBeranda.tsx`
- Buat: `frontend/src/komponen/BagianKopiArabika.tsx`
- Buat: `frontend/src/komponen/BagianFaseKopi.tsx`
- Buat: `frontend/src/komponen/BagianAnggota.tsx`
- Buat: `frontend/src/komponen/BagianTentangKami.tsx`
- Buat: `frontend/src/komponen/ModalInformasi.tsx`

**Langkah 1: Buat `IkonVektor.tsx` dengan seluruh SVG vektor tajam**
- `LogoFruitscan`: Irisan buah oranye + daun hijau + kata `FRUIT` (`#1B5E27`) `SCAN` (`#74CE20`).
- `IkonBeranda`, `IkonJenisBuah`, `IkonDeteksi`, `IkonKelompok`, `IkonTentangKami`.
- `IkonKacaPembesar`, `IkonPetir`, `IkonPerisai`.
- `IkonUnggah`, `IkonKamera`.
- `IlustrasiKartuAnggota`: Ilustrasi vektor langit biru-awan putih-bukit hijau limau & hijau zaitun persis kotak kartu `4.jpg`.

**Langkah 2: Implementasikan 7 komponen UI matching `1.jpg`, `2.jpg`, `4.jpg`, `5.jpg`, `6.jpg`**
- `BilahNavigasi.tsx`: Floating pill putih di atas (`position: sticky` / `fixed` responsif), tombol menu mobile (drawer/toggle bersih di layar sempit), active pill `#EBF4D7` + garis bawah `#1B5E27` otomatis via `IntersectionObserver`.
- `BagianBeranda.tsx`: Hero persis `1.jpg`, judul `DETEKSI WARNA` / `PADA BUAH ANDA`, latar dengan micro-parallax ringan berbasis `transform: translate3d` + `requestAnimationFrame` (otomatis mati jika `prefers-reduced-motion: reduce`), serta pil putih bawah 3 keunggulan.
- `BagianKopiArabika.tsx`: Judul `Kopi Arabika`, kartu putih dengan sudut kanan atas membulat besar, foto di kiri, paragraf di kanan + tombol `SELENGKAPNYA` yang membuka `ModalInformasi`.
- `BagianFaseKopi.tsx`: Seksi putih melengkung di atas, 5 kartu lengkap (`Matang (Ripe)`, `Setengah Matang (Semi-Ripe)`, `Lewat Matang (Overripe)`, `Mentah (Unripe)`, `Kering / Cacat (Dry)`) dengan foto sudut daun asimetris persis `6.jpg`.
- `BagianAnggota.tsx`: Judul `Anggota Kelompok`, 4 kartu `#B5CE74` dengan `IlustrasiKartuAnggota` + pil putih `NAMA` / `NPM` dari `kontenFruitscan.ts`, serta pita bawah `#5F7D2C`.
- `BagianTentangKami.tsx`: Latar foto cabang kopi, kartu kaca buram terang dengan `LogoFruitscan`, deskripsi, 2 kolom tautan (`Informasi` & `Fitur Kami`) yang masing-masing membuka `ModalInformasi`, dan `© 2026`.
- `ModalInformasi.tsx`: Modal aksesibel (`role="dialog"`, `aria-modal="true"`, tutup via tombol `X`, klik backdrop, atau tombol `Escape`).

**Langkah 3: Commit**
```powershell
git add frontend/src/komponen/IkonVektor.tsx frontend/src/komponen/BilahNavigasi.tsx frontend/src/komponen/BagianBeranda.tsx frontend/src/komponen/BagianKopiArabika.tsx frontend/src/komponen/BagianFaseKopi.tsx frontend/src/komponen/BagianAnggota.tsx frontend/src/komponen/BagianTentangKami.tsx frontend/src/komponen/ModalInformasi.tsx
git commit -m "feat(frontend): bangun komponen visual fruitscan sesuai mockup"
```

---

### Tugas 7: Seksi Interaktif Deteksi Buah (`BagianDeteksiBuah.tsx`, `KanvasSegmentasi.tsx`) & Perakitan `App.tsx`

**File:**
- Buat: `frontend/src/komponen/KanvasSegmentasi.tsx`
- Buat: `frontend/src/komponen/BagianDeteksiBuah.tsx`
- Buat: `frontend/src/komponen/BagianDeteksiBuah.test.tsx` (atau uji logika pemetaan/seleksi di `frontend/src/lib/bantuDeteksi.test.ts` jika tanpa jsdom)
- Ubah: `frontend/src/App.tsx`
- Ubah: `frontend/src/main.tsx`
- Hapus: file komponen/lama `KopiVision_ID` di `frontend/src/` (`NavigasiAtas.tsx`, `BagianHero.tsx`, `AlurKebun.tsx`, `BagianPrinsip.tsx`, `SpektrumFase.tsx`, `StudioDeteksi.tsx`, `KanvasDeteksi.tsx`, `CatatanKaki.tsx`, `styles.css`, `kopivision_copy.test.ts`, `lib/*.ts`)

**Langkah 1: Tulis unit test helper seleksi poligon & ringkasan komposisi warna**
Buat `frontend/src/lib/bantuDeteksi.ts` dan `frontend/src/lib/bantuDeteksi.test.ts` (TDD):
- `hitungRingkasanKelas(daftarObjek, ruangWarna)` -> menghitung jumlah buah per kelas (`unripe`, `semi_ripe`, `ripe`, `overripe`, `dry`).
- `bentukTitikSvg(poligon)` -> mengubah array `[[x, y], ...]` menjadi string `"x1,y1 x2,y2 ..."`.
- `hitungTitikTengah(poligon)` -> mengembalikan `{x, y}` rata-rata untuk posisi label di kanvas SVG.

Jalankan `cmd /c npm --prefix frontend test`, pastikan gagal sebelum implementasi.

**Langkah 2: Implementasikan `KanvasSegmentasi.tsx` & `BagianDeteksiBuah.tsx`**
- Keadaan awal (`3.jpg`):
  - Latar `#EBF4D7` + pita bawah `#1B5E27`.
  - Kiri: foto ceri kopi `contoh_1.jpg` dalam bingkai sudut membulat (`border-radius: 20px`).
  - Kanan: judul `Deteksi Buah`, subjudul `Unggah gambar atau gunakan kamera untuk mendeteksi buah secara otomatis.`, dua tombol pil `Upload Foto` (`#74CE20`) dan `Buka Kamera` (`#1B5E27`), serta baris tombol kecil `Coba Foto Contoh` (`Contoh 1`–`Contoh 4` dari `/media/contoh_pct/`) agar pengguna bisa langsung menguji tanpa mencari berkas.
  - Kamera: `navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })` dengan pratinjau video + tombol `Ambil Foto` & `Tutup Kamera`, fallback input kamera `capture="environment"` jika izin ditolak / tidak tersedia.
- Keadaan setelah deteksi berhasil:
  - Baris diagnosis citra (`Kecerahan`, `Kontras`, `Ketajaman`, `Status Perbaikan`).
  - Pemilih tampilan citra (`Hasil Perbaikan`, `Gambar Asli`, `Grayscale`) dan tab metode analisis warna (`RGB`, `HSV`, `CIELAB`).
  - `KanvasSegmentasi.tsx`: Menampilkan gambar base64 aktif + overlay `<svg viewBox="0 0 width height">` poligon terisi transparan sesuai warna `PETA_WARNA_RGB` (`0.38` fill opacity, stroke tebal, sorotan putih tebal `strokeWidth` besar pada buah terpilih) — klik poligon langsung memilih buah `#id`.
  - Kartu Perbandingan 3 Ruang Warna (untuk buah yang sedang dipilih): persentase 5 kelas pada `RGB`, `HSV`, dan `CIELAB`, `confidence_pct`, `keterangan_objek`, dan `verifikasi_pengguna` (persis tabel Cell 34 notebook).
  - Tabel ringkas daftar seluruh buah terdeteksi (klik baris untuk menyorot poligon di kanvas).
  - Tombol `Deteksi Foto Lain` untuk kembali memilih/mengunggah foto baru.

**Langkah 3: Rakit `frontend/src/App.tsx` & `frontend/src/main.tsx`, lalu bersihkan berkas lama**
- Pastikan seluruh teks/ID seksi sesuai navigasi (`#beranda`, `#jenis-buah`, `#deteksi`, `#kelompok`, `#tentang-kami`).
- Hapus file/test lama di `frontend/src/` yang berasal dari `KopiVision_ID`.
- Jalankan:
  ```powershell
  cmd /c npm --prefix frontend test
  cmd /c npm --prefix frontend run build
  ```
  Keduanya wajib lolos tanpa error.

**Langkah 4: Commit**
```powershell
git add -A frontend
git commit -m "feat(frontend): tambah deteksi buah interaktif kanvas poligon dan rakit fruitscan"
```

---

### Tugas 8: Verifikasi End-to-End, Inspeksi Visual (`impeccable`), & Dokumentasi Akhir

**Langkah 1: Jalankan seluruh suite test backend & frontend bersamaan**
```powershell
& ".venv\Scripts\python.exe" -m pytest backend/tests -v
cmd /c npm --prefix frontend test
cmd /c npm --prefix frontend run build
```

**Langkah 2: Jalankan backend + frontend preview dan uji deteksi end-to-end dengan Playwright / `impeccable`**
1. Jalankan backend (`uvicorn app.utama:app --app-dir backend --host 127.0.0.1 --port 8000`) dan frontend (`npm --prefix frontend run preview -- --host 127.0.0.1 --port 5173`) di latar belakang.
2. Tangkap layar pertama desktop (`1366x768`) dan mobile (`390x844`):
   ```powershell
   impeccable first-viewport --url http://127.0.0.1:5173 --out desktop.png --width 1366 --height 768
   impeccable first-viewport --url http://127.0.0.1:5173 --out mobile.png --width 390 --height 844
   ```
3. Jalankan `impeccable detect --json --changed` pada folder `frontend`.
4. Uji alur interaktif di Playwright headless:
   - Klik `SELENGKAPNYA` -> modal terbuka dan bisa ditutup.
   - Scroll ke `#deteksi`, klik `Contoh 1`, tunggu respons `/api/deteksi-gambar` selesai (`200 OK`), verifikasi poligon SVG muncul, ganti tab ke `HSV` dan `CIELAB`, ganti tampilan ke `Grayscale`, klik poligon buah `#1` dan verifikasi tabel perbandingan 3 metode tampil akurat.
   - Periksa console browser bebas error.

**Langkah 3: Jalankan finish review & dokumentasi sistem desain (`impeccable`)**
- Hasilkan `DESIGN.md` dan `.impeccable/design.json` yang akurat untuk `FRUITSCAN`, dan tinjau hasil `desktop.png` & `mobile.png`.
- Hentikan proses server background dan hapus tangkapan layar sementara (`desktop.png`, `mobile.png`) setelah diverifikasi, atau simpan di Temp bila tidak perlu di repo.

**Langkah 4: Commit akhir**
```powershell
git status --short
git add DESIGN.md .impeccable/design.json
git commit -m "docs: tambah dokumen desain fruitscan setelah verifikasi visual"
```
(Pastikan file untracked pra-ada `research/` dan `test_images_35_classes/` tetap tidak ikut ter-commit atau berubah.)
