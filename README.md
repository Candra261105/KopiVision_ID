# KopiVision ID

**Sistem deteksi kematangan buah kopi Arabika berbasis website** yang menggabungkan segmentasi instans `YOLO26n-seg`, perbaikan kualitas citra adaptif berbasis grayscale, serta analisis warna pada ruang `RGB`, `HSV`, dan `CIELAB`.

Aplikasi web lokal untuk membaca kematangan buah kopi dari foto. Seluruh logika inferensi dan klasifikasi mengikuti notebook proyek `coffee_fruit_ripeness.ipynb` dengan bobot model `backend/model/yolo26n_seg_kopi.pt` (1 kelas `kopi`, `imgsz=640`, `conf=0.45`).

| Akses | Keterangan |
|---|---|
| [Demo online — Hugging Face Space](https://monikahung-kopivision-id.hf.space/) | Demo lengkap frontend dan backend; unggah foto dan deteksi dapat langsung dicoba. |
| [Landing page — GitHub Pages](https://candra261105.github.io/KopiVision_ID/) | Tampilan statis landing dan halaman `/deteksi` (tanpa backend). |

![Halaman utama KopiVision ID](docs/images/beranda.png)

*Halaman utama KopiVision ID: hero "Kenali cerinya... sebelum petik." dengan foto dompolan buah kopi dan ajakan mulai deteksi.*

## Fitur utama

- **Segmentasi tiap buah:** `YOLO26n-seg` memisahkan buah kopi dari latar belakang maupun dari buah lain dalam satu dompolan, lalu menggambar satu poligon untuk setiap buah.
- **Perbaikan citra otomatis:** denoise 3x3 pilihan pengguna (`Median`, `Gaussian`, atau tanpa denoise), diagnosis grayscale, lalu koreksi adaptif `Gamma`, `CLAHE`, dan `Sharpen` hanya saat kondisi citra memenuhi ambang batas.
- **Klasifikasi lima fase kematangan:** piksel di dalam tiap buah dianalisis paralel pada ruang warna `RGB`, `HSV`, dan `CIELAB`, lalu hasil ketiganya dapat dibandingkan.
- **Hasil yang transparan:** setiap buah menampilkan tingkat kepercayaan model, komposisi piksel tiap fase, kategori akhir pada tiga ruang warna, catatan kondisi fisik, dan rekomendasi verifikasi lanjutan.
- **Pemeriksaan kondisi fisik:** objek yang menyentuh tepi bingkai, berukuran kecil, atau berdekatan dengan buah lain ditandai otomatis.
- **Dua jalur akses:** berjalan lokal di laptop/PC (FastAPI + React/Vite) atau online melalui Hugging Face Space (Gradio Client).
- **Responsif:** tampilan desktop dan smartphone, dengan input unggah foto maupun kamera browser.

## Tampilan website

### Halaman utama

| Fase kematangan | Cerita kopi |
|---|---|
| ![Section fase kematangan](docs/images/fase-kematangan.png) | ![Section cerita kopi](docs/images/cerita-kopi.png) |
| Alur baca "Lihat cerinya. Baca fasenya.": kontur setiap buah, warna di tiga ruang, lalu fase kematangan. | Bagian editorial "Dari bunga ke ceri." yang menjelaskan Kopi Arabika dan perjalanan dari biji hingga buah siap petik. |

### Halaman deteksi dan hasil

| Unggah foto dan pilih denoise | Hasil per buah |
|---|---|
| ![Workspace deteksi KopiVision ID](docs/images/deteksi-unggah.png) | ![Hasil deteksi per buah](docs/images/hasil-deteksi.png) |
| Workspace `/deteksi`: unggah foto atau buka kamera, lalu pilih metode denoise Median, Gaussian, atau tanpa denoise. | Panel buah #4: poligon bernomor pada foto, pilihan tampilan citra dan ruang warna, confidence, kondisi fisik, serta perbandingan keputusan RGB, HSV, dan CIELAB. |

| Ringkasan sebaran fase dan daftar objek |
|---|
| ![Ringkasan sebaran fase dan daftar objek](docs/images/hasil-ringkasan.png) |
| Ringkasan jumlah buah per fase kematangan pada ruang warna terpilih, diikuti tabel 13 objek berisi confidence, kategori, dan kondisi fisiknya. Baris tabel dapat diklik untuk memilih buah pada kanvas. |

### Tampilan smartphone

| Halaman utama | Halaman deteksi | Hasil deteksi |
|---|---|---|
| <img src="docs/images/mobile-beranda.jpg" alt="Tampilan mobile halaman utama" width="230"> | <img src="docs/images/mobile-deteksi.jpg" alt="Tampilan mobile halaman deteksi" width="230"> | <img src="docs/images/mobile-hasil.jpg" alt="Tampilan mobile hasil deteksi" width="230"> |
| Nuansa editorial yang sama dengan versi desktop. | Input foto dan pilihan denoise tetap mudah dijangkau. | Hasil deteksi menampilkan citra berpoligon dan panel rincian buah. |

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

## Arsitektur sistem

![Arsitektur dan dua jalur pengiriman KopiVision ID](docs/images/arsitektur.png)

*Frontend React + TypeScript memilih jalur backend secara otomatis berdasarkan hostname: FastAPI saat lokal atau melalui `VITE_API_URL`, dan Gradio Client saat diakses di Hugging Face Space.*

1. Pengguna memilih foto atau mengambil gambar lewat kamera, memilih metode denoise, lalu mengirim permintaan.
2. **Jalur lokal (HTTP):** frontend mengirim `multipart/form-data` ke `POST /api/deteksi-gambar` pada FastAPI dengan batas berkas 10 MB.
3. **Jalur Hugging Face:** frontend memakai `@gradio/client` untuk memanggil endpoint `/deteksi_kopi` pada Space `monikahung/kopivision-id`.
4. Kedua jalur memakai layanan yang sama, yaitu `LayananDeteksiKopi`: perbaikan citra grayscale adaptif, segmentasi instans `YOLO26n-seg`, lalu analisis warna tiap buah.
5. Respons JSON berisi diagnosis kualitas citra, tiga citra JPEG (asli, grayscale, hasil perbaikan), serta daftar objek lengkap dengan poligon dan hasil tiga ruang warna. Frontend merendernya sebagai kanvas interaktif, panel diagnosis, dan tabel objek.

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

## Menjalankan di Hugging Face Space

- File `app.py` di root adalah pintu masuk Space. Gradio menyajikan build frontend di `backend/static` layar penuh, sementara fungsinya diekspor sebagai endpoint `/deteksi_kopi` yang dipanggil frontend melalui `@gradio/client`.
- Space aktif tersedia di <https://monikahung-kopivision-id.hf.space/>.
- Frontend mendeteksi hostname `.hf.space` atau `huggingface.co` lalu otomatis memakai jalur Gradio, sehingga pengguna tidak perlu mengatur `VITE_API_URL`.

## Deploy statis ke GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` menjalankan tes, membangun `frontend/`, lalu menerbitkannya ke GitHub Pages setiap push ke `main`.

- URL: https://candra261105.github.io/KopiVision_ID/
- Base build diambil dari nama repo (`/KopiVision_ID/`). Semua path media dan rute memakai `import.meta.env.BASE_URL` lewat helper `src/aset.ts` dan `src/rute.ts`.
- Rute `/deteksi` memakai salinan `index.html` sebagai `404.html` agar deep link tetap membuka aplikasi.
- GitHub Pages hanya menyajikan frontend statis. Backend FastAPI tidak ikut ter-deploy, jadi unggah foto dan kamera di situs publik akan gagal sampai backend dipisah dan diarahkan. Landing, fase, dan tampilan halaman deteksi tetap bisa dibuka.

Aktifkan sekali di **Settings > Pages > Build and deployment > Source: GitHub Actions**.

## Alur pemrosesan citra

![Flowchart utama alur deteksi kematangan buah kopi](docs/images/alur-deteksi.png)

*Alur utama: pilih denoise dan input citra, perbaiki kualitas citra secara adaptif, segmentasi `YOLO26n-seg`, erosi mask, analisis RGB/HSV/CIELAB, lalu tampilkan hasil.*

1. **Perbaikan citra grayscale:** Denoising 3x3 (`median`, `gaussian`, atau `none`), diagnosis kecerahan/kontras/ketajaman, lalu koreksi adaptif `Gamma` (`<95` atau `>175`), `CLAHE` pada kanal `L*` (`<45`), dan `Sharpen` (`<100`).
2. **Segmentasi instance:** Model `YOLO26n-seg` mendeteksi poligon per buah pada `imgsz=640` dan `conf=0.45`.
3. **Erosi dan analisis warna:** Mask tiap buah dierosi 1 piksel untuk mengurangi gangguan latar tepi, lalu dihitung rata-rata `RGB`, `HSV`, `CIELAB`, dan pemeriksaan fisik (menyentuh tepi, objek kecil, objek berdekatan).

### Perbaikan kualitas citra adaptif

![Flowchart perbaikan kualitas citra](docs/images/alur-perbaikan-citra.png)

*Tahapan perbaikan citra: denoise, diagnosis grayscale, lalu koreksi Gamma, CLAHE, dan Sharpen dijalankan terpisah sesuai ambang.*

- **Denoise:** `Median 3x3`, `Gaussian 3x3`, atau tanpa denoise.
- **Diagnosis grayscale setelah denoise:** rata-rata kecerahan (μ), simpangan baku kontras (σ), dan varians Laplacian sebagai ketajaman (T).
- **Gamma LUT:** aktif jika μ < 95 atau μ > 175, dengan nilai γ dibatasi 0,65–1,55.
- **CLAHE:** aktif jika σ < 45 pada kanal `L*` CIELAB (`clipLimit=2.0`, grid 8x8).
- **Sharpen:** aktif jika T < 100 dengan unsharp masking `1.3·I − 0.3·Gaussian(I)`.

### Klasifikasi warna dan keputusan fase

![Flowchart keputusan kematangan](docs/images/alur-keputusan.png)

Untuk setiap buah, piksel di dalam mask hasil erosi disaring dari pantulan cahaya (glare), dikelompokkan ke lima kategori pada masing-masing ruang warna, lalu proporsi tiap kategori menentukan kelas akhir dengan urutan prioritas:

1. `dry` ≥ 25% menjadi **Kering / Cacat**.
2. `unripe` ≥ 70% dan `semi_ripe + ripe` < 25% menjadi **Mentah**.
3. `semi_ripe + ripe` ≥ 25%, `ripe` < 45%, dan `overripe` < 25% menjadi **Setengah Matang**.
4. `ripe` ≥ 45% dan `ripe` ≥ `overripe` menjadi **Matang**.
5. `overripe` ≥ 35% atau `ripe + overripe` ≥ 50% menjadi **Lewat Matang**.
6. Jika tidak ada yang terpenuhi, dipilih rasio terbesar di antara empat kelas non-`dry`.

Pemeriksaan yang sama dijalankan terpisah untuk `RGB`, `HSV`, dan `CIELAB`, sehingga pengguna bisa melihat apakah ketiga ruang warna sepakat atau berbeda. Kondisi fisik ditandai jika poligon menyentuh tepi (≤ 4 piksel dari batas citra), luas mask < 1% luas citra (objek kecil), atau mask berdilasi 9x9 beririsan dengan buah lain (berdekatan). Buah dengan salah satu tanda tersebut, atau salah satu hasil ruang warnanya `dry`, mendapat status **Perlu verifikasi lanjutan oleh pengguna**; selain itu **Objek jelas, siap diproses**.

## Hasil pelatihan model

Model `YOLO26n-seg` dilatih pada dataset publik [Coffee Fruit Maturity Computer Vision Model](https://universe.roboflow.com/ciencia-cafeto/coffee-fruit-maturity-befkg) yang terdiri dari 996 citra: 797 citra train (11.510 instances), 100 citra valid (1.681 instances), dan 99 citra test (1.580 instances). Enam kelas asli dataset disatukan menjadi satu kelas `kopi` untuk tugas segmentasi, sedangkan penentuan kematangan dilakukan setelahnya oleh modul analisis warna. Pelatihan memakai 200 epoch, `imgsz=640`, `batch=8`, AdamW (`lr0=0.001`), dan `patience=40`.

| Data | Precision mask | Recall mask | mAP50 mask | mAP50-95 mask |
|---|---|---|---|---|
| Validasi | 0,943 | 0,909 | 0,959 | 0,858 |
| Test | 0,932 | 0,915 | 0,956 | 0,859 |

Pada data test, kurva precision-recall mencapai mAP50 0,956 dengan puncak F1 0,92 pada confidence threshold 0,626. Confusion matrix mencatat 1.541 objek kopi terdeteksi benar dan 22 objek terlewat.

## Hasil uji coba deteksi

Pengujian pada laporan memakai satu citra dompolan kopi Arabika dari data test dengan filter `Median 3x3`.

| Citra uji | Label kematangan asli (Roboflow) |
|---|---|
| ![Citra uji dompolan kopi](docs/images/contoh-kopi.jpg) | ![Label Roboflow pada citra uji](docs/images/label-roboflow.png) |
| Citra uji berisi 13 buah kopi yang saling berdekatan. | Anotasi asli dataset: 5 mentah, 5 setengah matang, dan 3 matang. |

<img src="docs/images/hasil-uji-deteksi.png" alt="Hasil deteksi citra uji di website KopiVision ID" width="620">

*Hasil deteksi citra uji di website: seluruh 13 buah terdeteksi dengan confidence 78,3%–96,6%; tampilan memakai ruang warna CIELAB dengan buah #9 dipilih.*

- **Diagnosis citra:** μ = 104,3; σ = 44,1; T = 87,0. Kecerahan berada di rentang normal 95–175 sehingga Gamma tidak aktif. Kontras (σ < 45) dan ketajaman (T < 100) memicu `CLAHE` dan `Sharpen` (status: *Diperbaiki: Median Filter (3x3), CLAHE, Sharpen*).
- **Segmentasi:** `YOLO26n-seg` mendeteksi 13 dari 13 buah (kelengkapan 100% terhadap anotasi asli) dengan confidence 78,3%–96,6%.
- **Klasifikasi tiga ruang warna:** perbandingan hasil per buah dengan label asli dataset dirangkum pada tabel berikut.

| Sumber / ruang warna | Mentah | Setengah Matang | Matang | Lewat Matang | Kering / Cacat |
|---|---|---|---|---|---|
| Label asli (Roboflow) | 5 | 5 | 3 | 0 | 0 |
| Ruang warna RGB | 0 | 5 | 3 | 0 | 5 |
| Ruang warna HSV | 0 | 8 | 4 | 0 | 1 |
| Ruang warna CIELAB | 0 | 7 | 5 | 0 | 1 |

Temuan utama dari pengujian tersebut:

- **Buah matang dalam bayangan (#4 dan #10):** RGB menganggap keduanya `dry` karena kecerahan dan kanal merahnya turun di bawah ambang; HSV dan CIELAB tetap mengenali keduanya sebagai `ripe` karena memisahkan informasi kromatis dari kecerahan.
- **Buah fase peralihan (#8):** HSV tepat mengklasifikasikan `semi_ripe`, sedangkan RGB dan CIELAB menggesernya ke `ripe`.
- **Buah berlabel mentah (#6, #9, #12, #13):** semuanya bergeser ke `semi_ripe` pada HSV dan CIELAB (serta pada RGB untuk #6 dan #9) karena rona hijau kekuningan dan peningkatan kontras CLAHE; #12 dan #13 menjadi `dry` pada RGB akibat bayangan.
- **Oklusi berat (#11):** ketiga ruang warna menilainya `dry` karena bayangan gelap merata, menunjukkan klasifikasi berbasis aturan warna tetap membutuhkan pencahayaan yang cukup merata pada permukaan buah.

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
app.py                        Pintu masuk Hugging Face Space (Gradio + endpoint /deteksi_kopi)
backend/
  app/
    utama.py                  Inisialisasi FastAPI dan CORS
    main.py                   Alias ASGI untuk app.utama
    konfigurasi.py            Pembacaan konfigurasi dan path model
    rute/api.py               Endpoint /kesehatan, /api/info-model, /api/deteksi-gambar
    layanan/
      perbaikan_citra.py      Pipeline denoising, diagnosis grayscale, Gamma, CLAHE, Sharpen
      analisis_warna.py       Perhitungan RGB/HSV/CIELAB dan klasifikasi 5 fase
      layanan_deteksi.py      Inferensi YOLO26n-seg dan ekstraksi poligon
    skema/deteksi.py          Skema respons Pydantic
  model/yolo26n_seg_kopi.pt   Bobot model YOLO26n-seg
  static/                     Build frontend untuk server lokal dan Hugging Face Space
  tests/                      Unit test dan API test backend
frontend/
  src/animasi/                Hook GSAP dengan cleanup dan dukungan reduced motion
  src/komponen/               Komponen landing, workspace deteksi, dan overlay polygon
  src/data/kontenKopivision.ts Konten statis, daftar anggota, dan deskripsi 5 fase
  src/api.ts                  Klien API deteksi (FastAPI lokal atau Gradio Client HF Space)
  public/media/               Foto sampel buah kopi dan aset lokal
docs/images/                  Gambar dokumentasi README
DESIGN.md                     Spesifikasi sistem visual KopiVision ID
PRODUCT.md                    Dokumen konteks dan prinsip produk KopiVision ID
```

## Tim pengembang

Dokumentasi ini disusun berdasarkan laporan Tugas Proyek **Sistem Deteksi Kematangan Buah Kopi Arabika Berbasis Website Menggunakan YOLO26-Seg dan Deteksi Warna pada Citra**, mata kuliah Pengolahan Citra (PCT106), Politeknik Manufaktur Negeri Bangka Belitung, tahun 2026/2027.

| Nama | NIM |
|---|---|
| Candra Prayoga | 1062309 |
| Giovani Siburian | 1062315 |
| Igus Wiyandi | 1062211 |
| Monika | 1062320 |

Tautan terkait:

- Dataset: [Coffee Fruit Maturity Computer Vision Model](https://universe.roboflow.com/ciencia-cafeto/coffee-fruit-maturity-befkg) (Roboflow)
- Pelatihan model dan notebook: [Monikahung/coffee_fruit_ripeness](https://github.com/Monikahung/coffee_fruit_ripeness.git)
- Hasil pelatihan: [Google Drive](https://drive.google.com/drive/folders/1Q8U-Bjp3447-ojAFzmCtnfVHUbmc5sri?usp=drive_link)
- Repositori: [Candra261105/KopiVision_ID](https://github.com/Candra261105/KopiVision_ID)
- Demo: [KopiVision ID di Hugging Face Space](https://monikahung-kopivision-id.hf.space/)
