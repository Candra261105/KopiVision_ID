# FRUITSCAN

Aplikasi web lokal untuk mendeteksi buah kopi dan mengklasifikasikan 5 tingkat kematangan menggunakan segmentasi instance `YOLO26n-seg`, perbaikan citra adaptif berbasis grayscale, serta analisis warna `RGB`, `HSV`, dan `CIELAB`.

Seluruh logika inferensi dan klasifikasi mengikuti notebook proyek `coffee_fruit_ripeness.ipynb` dengan bobot model `backend/model/yolo26n_seg_kopi.pt` (1 kelas `kopi`, `imgsz=640`, `conf=0.45`).

## Lima fase kematangan

| Kelas | Label di web | Dasar penentuan utama |
|---|---|---|
| `unripe` | Mentah | Rasio hijau dominan (`G > R`, `H` di rentang hijau) |
| `semi_ripe` | Setengah Matang | Transisi hijau ke kuning/jingga (`H` 20–45) |
| `ripe` | Matang | Dominan merah cerah (`R > G`, `R > B`, `a* > 15`) |
| `overripe` | Lewat Matang | Merah gelap keunguan (`V` rendah, `L*` rendah) |
| `dry` | Kering / Cacat | Saturasi dan kecerahan rendah (`S` rendah, `V` gelap) |

## Prasyarat

- Windows 10 atau 11
- Python 3.11, `uv`, Node.js, dan npm

Cek versi di PowerShell:

```powershell
py --version
uv --version
node --version
cmd /c npm --version
```

## Menjalankan setelah clone

```powershell
uv venv .venv --python 3.11
uv pip install --python .venv\Scripts\python.exe -r backend\requirements.txt
cmd /c npm install --prefix frontend
run_all.cmd
```

Dua jendela Command Prompt akan terbuka untuk backend dan frontend.

| Layanan | Alamat |
|---|---|
| Frontend | http://127.0.0.1:5173 |
| Dokumentasi API | http://127.0.0.1:8000/docs |
| Cek kesehatan | http://127.0.0.1:8000/kesehatan |
| Info model | http://127.0.0.1:8000/api/info-model |

## Alur pemrosesan citra

1. **Perbaikan citra grayscale:** Denoising 3x3 (`median`, `gaussian`, atau `none`), diagnosis kecerahan/kontras/ketajaman, lalu koreksi adaptif `Gamma` (`<95` atau `>175`), `CLAHE` pada kanal `L*` (`<45`), dan `Sharpen` (`<100`).
2. **Segmentasi instance:** Model `YOLO26n-seg` mendeteksi poligon per buah pada `imgsz=640` dan `conf=0.45`.
3. **Erosi dan analisis warna:** Mask tiap buah dierosi 1 piksel untuk mengurangi gangguan latar tepi, lalu dihitung rata-rata `RGB`, `HSV`, `CIELAB`, dan pemeriksaan fisik (menyentuh tepi, objek kecil, objek berdekatan).

## Memakai API langsung

```powershell
curl.exe -X POST `
  -F "gambar=@C:\foto\kopi.jpg" `
  -F "metode_denoise=median" `
  http://127.0.0.1:8000/api/deteksi-gambar
```

Respons JSON memuat daftar `buah` (poligon SVG ternormalisasi, `kelas_kematangan`, skor `confidence`, nilai `rgb`, `hsv`, `cielab`, dan `catatan_fisik`), `ringkasan_kelas`, `perbaikan_citra`, serta preview base64 citra grayscale sebelum/sesudah perbaikan.

## Konfigurasi backend

| Environment variable | Default | Fungsi |
|---|---|---|
| `FRUITSCAN_MODEL_PATH` | `backend/model/yolo26n_seg_kopi.pt` | Path file bobot model `.pt` alternatif |
| `FRUITSCAN_CORS` | `http://127.0.0.1:5173,http://localhost:5173` | Daftar origin CORS dipisah koma |

## Pengujian

```powershell
$env:PYTHONPATH="backend"; .venv\Scripts\python.exe -m pytest backend/tests -v
cmd /c npm --prefix frontend test
cmd /c npm --prefix frontend run build
```

## Masalah umum

| Gejala | Penyebab | Solusi |
|---|---|---|
| `npm.ps1 cannot be loaded` di PowerShell | Kebijakan eksekusi PowerShell memblokir skrip | Jalankan lewat `cmd /c npm ...` |
| Frontend gagal memanggil API | Backend belum berjalan atau port `8000` terpakai | Jalankan `run_backend.cmd` lalu cek `http://127.0.0.1:8000/kesehatan` |
| Error `No module named 'app'` | `PYTHONPATH` atau `--app-dir backend` tidak dipasang | Jalankan `uvicorn app.utama:app --app-dir backend` |

## Struktur direktori utama

```text
backend/
  app/
    utama.py                  Inisialisasi FastAPI dan CORS
    konfigurasi.py            Pembacaan konfigurasi dan path model
    rute/api.py               Endpoint /kesehatan, /api/info-model, /api/deteksi-gambar
    layanan/
      perbaikan_citra.py      Pipeline denoising, diagnosis grayscale, Gamma, CLAHE, Sharpen
      analisis_warna.py       Perhitungan RGB/HSV/CIELAB dan klasifikasi 5 fase
      layanan_deteksi.py      Inferensi YOLO26n-seg dan ekstraksi poligon
    skema/deteksi.py          Skema respons Pydantic
  model/yolo26n_seg_kopi.pt   Bobot model YOLO26n-seg
  tests/                      Unit test dan API test backend
frontend/
  src/komponen/               Komponen UI FRUITSCAN (Beranda, Kopi Arabika, Fase, Deteksi, Anggota, Tentang Kami)
  src/data/kontenSitus.ts     Konten statis, daftar anggota, dan deskripsi 5 fase
  src/pustaka/                Klien API deteksi dan utilitas overlay poligon
  public/media/               Foto sampel buah kopi dan aset lokal
DESIGN.md                     Spesifikasi desain dan token antarmuka FRUITSCAN
PRODUCT.md                    Dokumen konteks dan prinsip produk FRUITSCAN
```
