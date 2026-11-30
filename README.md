# KopiVision ID

Aplikasi web lokal untuk membaca kematangan ceri kopi di ranting dari foto atau kamera. Backend memakai model **CherryPicker** (YOLOv8s, 5 kelas), frontend React dengan tampilan editorial bertema kebun kopi.

Model aktif: `models/cherrypicker_coffee.pt` (21,5 MB), sumber [Didi1316/CherryPicker](https://github.com/Didi1316/CherryPicker), dilatih pada 11.000+ gambar dari 14 dataset. mAP@0.5 keseluruhan `91,2%` **pada data validasi sumber**, bukan hasil uji ulang di kebun lokal.

## Lima fase yang dikenali

| Kelas model | Label di web | Saran panen |
|---|---|---|
| `ripe` | Ceri Matang | Petik sekarang |
| `semi_ripe` | Setengah Matang | Tunda, pantau 4–7 hari |
| `unripe` | Mentah | Biarkan matang |
| `overripe` | Terlalu Matang | Buang dari lot utama |
| `diseased` | Berpenyakit | Buang dan sanitasi ranting |

Angka per kelas dari repo sumber: `unripe` 97,1%, `semi_ripe` 90,5%, `ripe` 88,7%, `overripe` 81,2%, `diseased` 98,4% (presisi tinggi, tetapi banyak kasus terlewat). `overripe` paling mirip dengan `ripe`, jadi paling sering salah.

## Yang perlu disiapkan

- Windows 10 atau 11
- Python 3.11, `uv`, Node.js dan npm
- Koneksi internet sekali untuk mengunduh bobot model dan dependency

Cek cepat dari PowerShell:

```powershell
py --version
uv --version
node --version
cmd /c npm --version
```

## Menjalankan setelah clone

Dari folder project:

```powershell
uv venv .venv --python 3.11
uv pip install --python .venv\Scripts\python.exe -r backend\requirements.txt
cmd /c npm install --prefix frontend
.venv\Scripts\python.exe research\download_cherrypicker_model.py
run_all.cmd
```

Dua jendela Command Prompt akan terbuka. Biarkan keduanya tetap jalan selama web dipakai.

| Bagian | Alamat |
|---|---|
| Web | http://127.0.0.1:5173 |
| API docs | http://127.0.0.1:8000/docs |
| Health check | http://127.0.0.1:8000/health |
| Info model | http://127.0.0.1:8000/api/model-info |

## Memakai web

- **Hero, prinsip, dan spektrum fase:** Scroll untuk menyalakan teks prinsip dan menggeser 5 kartu fase. Di layar mobile, kartu bisa digeser manual tanpa efek sticky.
- **Coba Foto Contoh:** Di `#studio`, pilih salah satu dari lima foto ceri kopi lokal. Tidak perlu mencari file sendiri.
- **Unggah / kamera:** Pakai foto dari disk atau kamera browser. Klik kotak deteksi untuk menyorot hasilnya.
- **Semua Kelas (5) vs Mode Panen:** Mode Panen menyembunyikan `unripe` dan `semi_ripe`, menyisakan yang perlu dipetik atau dibuang.

Bobot `.pt` sengaja tidak masuk Git (lihat `.gitignore`). Skrip `research/download_cherrypicker_model.py` mengambil `models/best.pt` dari repo sumber dan menyimpannya sebagai `models/cherrypicker_coffee.pt`. Deskriptor gate ada di `models/cherrypicker_coffee.gate.json` dengan status `eligible` dan `imgsz` 640.

## Memakai API

```powershell
curl.exe -X POST `
  -F "file=@C:\foto\ranting-kopi.jpg" `
  http://127.0.0.1:8000/api/predict/image
```

Respons berisi `detections` dengan `class_name`, `fruit` (label Indonesia), `confidence`, dan `box`. Endpoint `/api/calibration-status` sengaja mengembalikan `available: false`: estimasi hari menuju matang belum dikalibrasi.

## Konfigurasi

Backend membaca environment variable berikut (otomatis fallback ke `FRUITVISION_*` jika variabel `KOPIVISION_*` kosong). Nilai di sini adalah default yang dipakai saat ini.

| Variable | Default | Fungsi |
|---|---|---|
| `KOPIVISION_MODEL_PATH` | kosong | Paksa model lain (fallback `FRUITVISION_MODEL_PATH`). Kosongkan agar CherryPicker yang dipilih. |
| `KOPIVISION_CONFIDENCE` | `0.45` | Ambang skor minimum deteksi |
| `KOPIVISION_MAX_UPLOAD_BYTES` | `10485760` | Batas ukuran upload (10 MB) |
| `KOPIVISION_MAX_IMAGE_PIXELS` | `16777216` | Batas total piksel gambar |
| `KOPIVISION_CORS_ORIGINS` | `http://127.0.0.1:5173,http://localhost:5173` | Asal yang boleh memanggil API |
| `KOPIVISION_AI_ENABLED` | `false` | Aktifkan penjelas AI opsional |

Urutan pemilihan model saat `KOPIVISION_MODEL_PATH` kosong: `cherrypicker_coffee.pt`, lalu `fruit_veg_yolo11m.pt`, lalu `yolov8s-world.pt` sebagai fallback demo. Model custom tanpa gate `eligible` ditolak kecuali `KOPIVISION_ALLOW_UNAPPROVED_CUSTOM=true`.

Contoh memakai model lain untuk perbandingan:

```powershell
$env:KOPIVISION_MODEL_PATH = 'models\fruit_veg_yolo11m.pt'
run_backend.cmd
Remove-Item Env:KOPIVISION_MODEL_PATH
```

## Masalah umum

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| `npm.ps1 cannot be loaded` di PowerShell | Kebijakan eksekusi script PowerShell | Pakai `cmd /c npm ...` seperti contoh di atas |
| `model_available: false` pada `/api/model-info` | Bobot belum ada di folder `models/` | Jalankan `.venv\Scripts\python.exe research\download_cherrypicker_model.py` |
| Nama model bukan `cherrypicker_coffee.pt` | Environment variable masih mengarah ke model lama | `Remove-Item Env:KOPIVISION_MODEL_PATH` (dan `FRUITVISION_MODEL_PATH` jika ada), lalu restart backend |
| Web menampilkan "Backend tidak terjangkau" | Backend belum jalan atau port 8000 dipakai proses lain | Jalankan `run_all.cmd`, lalu cek `http://127.0.0.1:8000/health` |

## Pengujian

Perintah yang dapat dijalankan di mesin pengembangan:

```powershell
$env:PYTHONPATH="."; .venv\Scripts\python.exe -m pytest backend/tests/ -q
cmd /c npm --prefix frontend test
cmd /c npm --prefix frontend run build
```

## Struktur folder

```text
backend/                       API FastAPI, registry model, dan service prediksi
frontend/src/components/       NavigasiAtas, BagianHero, BagianPrinsip, SpektrumFase, AlurKebun, StudioDeteksi, KanvasDeteksi, CatatanKaki
frontend/src/lib/              faseCeri.ts, gerakScroll.ts, kotakDeteksi.ts
frontend/public/media/         Foto kopi lokal, cutout transparan, ATTRIBUTION.md
models/                        Bobot lokal (diabaikan Git) dan file gate JSON
research/download_cherrypicker_model.py   Pengunduh bobot CherryPicker
docs/superpowers/              Spesifikasi dan rencana perubahan
run_all.cmd                    Menjalankan backend dan frontend sekaligus
```

Eksperimen lama (35 kelas buah/sayur, dataset tomat-labu-lemon, dan preset training) masih ada di `research/`, `docs/`, dan `training_presets/`, tetapi bukan model yang dipakai web sekarang.

## Batasan deteksi

- Model hanya mengenali ceri kopi yang terlihat di ranting. Bukan biji sangrai, daun, atau pohon secara utuh.
- Bounding box bukan segmentation mask; ceri yang tertutup daun atau terlalu jauh bisa terlewat.
- mAP di atas berasal dari dataset sumber. Pencahayaan, jarak, dan latar kebun setempat bisa menurunkan akurasi.
- Web tidak menghitung kadar gula, mutu rasa, estimasi hari panen, atau keamanan pangan.
- Tidak ada prediksi palsu saat bobot belum dipasang: `/api/model-info` akan menandai `model_available: false`.

## Sumber dan lisensi

Kode CherryPicker berlisensi MIT. Foto di `frontend/public/media/` berasal dari sumber Flickr/Openverse dengan beragam lisensi CC dan CC0, termasuk beberapa CC BY-NC dan CC BY-NC-ND. Rincian URL dan atribusi ada di [`frontend/public/media/ATTRIBUTION.md`](frontend/public/media/ATTRIBUTION.md). Periksa ketentuan sumber sebelum memakai ulang gambar atau bobot untuk keperluan komersial.
