# KopiVision ID

Aplikasi web lokal untuk membaca kematangan buah kopi dari foto. KopiVision ID memakai segmentasi instance `YOLO26n-seg`, perbaikan citra adaptif berbasis grayscale, serta analisis warna `RGB`, `HSV`, dan `CIELAB`.

Seluruh logika inferensi dan klasifikasi mengikuti notebook proyek `coffee_fruit_ripeness.ipynb` dengan bobot model `backend/model/yolo26n_seg_kopi.pt` (1 kelas `kopi`, `imgsz=640`, `conf=0.45`).

## Isi repo: proyek kopi saja

Repo ini berisi frontend, backend, model kopi, foto dan font web, pengujian aplikasi kopi, serta workflow deploy. Dataset tomat/labu/lemon, model buah lain, hasil training, dan skrip riset lama tidak diperlukan untuk menjalankan KopiVision dan sudah dikeluarkan dari isi terbaru.

Paket ZIP proyek sekitar 13 MB tanpa dependensi. Setelah ekstraksi, pasang dependensi sesuai petunjuk di bawah. Riwayat Git lama tetap dipertahankan, sehingga ukuran clone lengkap dapat lebih besar daripada ZIP terbaru. Pembersihan ini tidak mengubah source deteksi, bobot model kopi, atau tampilan web.

## Lima fase kematangan

| Kelas | Label di web | Dasar penentuan utama |
|---|---|---|
| `unripe` | Mentah | Rasio hijau dominan (`G > R`, `H` di rentang hijau) |
| `semi_ripe` | Setengah Matang | Transisi hijau ke kuning/jingga (`H` 20–45) |
| `ripe` | Matang | Dominan merah cerah (`R > G`, `R > B`, `a* > 15`) |
| `overripe` | Lewat Matang | Merah gelap keunguan (`V` rendah, `L*` rendah) |
| `dry` | Kering / Cacat | Saturasi dan kecerahan rendah (`S` rendah, `V` gelap) |

## Struktur halaman

- `/` adalah landing editorial dengan urutan hero, manifesto, fase kematangan, showcase deteksi, cerita kopi, anggota, dan footer.
- `/deteksi` adalah workspace untuk unggah foto, membuka kamera, memilih denoise, melihat diagnosis, dan memeriksa hasil.
- Route yang tidak dikenal diarahkan kembali ke `/`.
- Navigasi Back/Forward browser memakai History API. Tautan dari workspace ke section landing akan menggulir setelah landing selesai dirender.
- Overlay hasil memakai satu outline poligon per objek dan nomor buah di tengah polygon. Tidak ada bounding box atau label yang menutupi foto; seluruh area polygon menjadi hit-area untuk memilih buah.
- Panel pada hero dan showcase hanya pratinjau statis bentuk laporan. Panel itu tidak menampilkan confidence, akurasi, diagnosis, atau persentase hasil pengguna.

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

Dua jendela Command Prompt akan terbuka untuk backend dan frontend. Buka `http://127.0.0.1:5173/` untuk landing atau langsung `http://127.0.0.1:5173/deteksi` untuk workspace.

| Layanan | Alamat |
|---|---|
| Frontend | http://127.0.0.1:5173 |
| Dokumentasi API | http://127.0.0.1:8000/docs |
| Cek kesehatan | http://127.0.0.1:8000/kesehatan |
| Info model | http://127.0.0.1:8000/api/info-model |

## Deploy statis ke GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` menjalankan tes, membangun `frontend/`, lalu menerbitkannya ke GitHub Pages setiap push ke `main`.

- URL: https://candra261105.github.io/KopiVision_ID/
- Base build diambil dari nama repo (`/KopiVision_ID/`). Semua path media dan rute memakai `import.meta.env.BASE_URL` lewat helper `src/aset.ts` dan `src/rute.ts`.
- Rute `/deteksi` memakai salinan `index.html` sebagai `404.html` agar deep link tetap membuka aplikasi.
- GitHub Pages hanya menyajikan frontend statis. Backend FastAPI tidak ikut ter-deploy, jadi unggah foto dan kamera di situs publik akan gagal sampai backend dipisah dan diarahkan. Landing, fase, dan tampilan halaman deteksi tetap bisa dibuka.

Aktifkan sekali di **Settings > Pages > Build and deployment > Source: GitHub Actions**.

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

Respons JSON memiliki tiga kelompok field di level teratas:

- `diagnosis`: nilai `kecerahan`, `kontras`, `ketajaman`, dan `status` perbaikan citra.
- `citra_asli`, `citra_grayscale`, dan `citra_perbaikan`: data URL JPEG untuk preview pada frontend.
- `daftar_objek`: daftar objek terdeteksi. Setiap item memuat `id`, `objek`, `confidence_pct`, `hasil_deteksi`, `keterangan_objek`, `verifikasi_pengguna`, `ukuran_citra`, dan `poligon`.
- `hasil_deteksi` berada di dalam setiap item `daftar_objek`. Isinya mencakup ruang `RGB`, `HSV`, dan `CIELAB`, dengan `persentase`, `kategori_akhir`, dan `kelas_kode` pada masing-masing ruang.

## Kamera dan media

Tombol `Buka Kamera` meminta izin kamera browser. Jika kamera tidak tersedia atau izin ditolak, KopiVision ID menampilkan pesan dan membuka jalur pemilihan file sebagai fallback. Foto utama landing dan workspace disimpan lokal di `frontend/public/media/`, dengan sumber dan lisensi dicatat di [`frontend/public/media/ATTRIBUTION.md`](frontend/public/media/ATTRIBUTION.md). Aset yang provenance-nya belum terverifikasi ditandai di file atribusi tersebut.

## Konfigurasi backend

| Environment variable | Default | Fungsi |
|---|---|---|
| `FRUITSCAN_MODEL_PATH` | `backend/model/yolo26n_seg_kopi.pt` | Path file bobot model `.pt` alternatif. Nama variabel dipertahankan untuk kompatibilitas konfigurasi internal. |
| `FRUITSCAN_CORS` | `http://127.0.0.1:5173,http://localhost:5173` | Daftar origin CORS dipisah koma. Nama variabel dipertahankan untuk kompatibilitas konfigurasi internal. |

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
| Kamera ditolak atau tidak tersedia | Browser tidak memberi `getUserMedia` atau izin kamera ditolak | Gunakan pesan fallback lalu pilih `Upload Foto` |
| Refresh langsung `/deteksi` pada server development | Server statis perlu fallback ke `index.html` | Gunakan `run_frontend.cmd` atau `npm run dev` Vite lokal |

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
  src/animasi/                Hook GSAP dengan cleanup dan dukungan reduced motion
  src/komponen/               Komponen landing, workspace deteksi, dan overlay polygon
  src/data/kontenFruitscan.ts Konten statis, daftar anggota, dan deskripsi 5 fase
  src/api.ts                  Klien API deteksi
  public/media/               Foto sampel buah kopi dan aset lokal
DESIGN.md                     Spesifikasi sistem visual KopiVision ID
PRODUCT.md                    Dokumen konteks dan prinsip produk KopiVision ID
```
