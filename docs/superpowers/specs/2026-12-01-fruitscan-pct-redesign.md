# Desain Transformasi FRUITSCAN (`PROGRES PROYEK PCT`)

Tanggal: 1 Desember 2026
Status: Menunggu persetujuan pengguna

## 1. Tujuan & Ruang Lingkup

Mengganti seluruh pipeline deteksi dan tampilan lama (`KopiVision_ID` / `cherrypicker_coffee.pt`) dengan sistem **FRUITSCAN** sesuai `PROGRES PROYEK PCT`:
- **Model & Pipeline AI**: `YOLO26n-seg` (`best.pt`, 1 kelas `kopi`) + perbaikan citra grayscale (`enhance_image_with_grayscale`) + ekstraksi poligon dengan erosi `1px` + analisis 3 ruang warna (`RGB`, `HSV`, `CIELAB`) ke 5 kelas (`unripe`, `semi_ripe`, `ripe`, `overripe`, `dry`) + pemeriksaan kondisi fisik objek (`touches_border`, `is_small`, `is_adjacent`, `verifikasi_pengguna`).
- **UI/UX**: Menyusun ulang halaman web agar sama persis dengan 6 layar mockup `ui_ux_design/1.jpg`–`6.jpg` (`Beranda`, `Kopi Arabika`, `5 Fase Buah Kopi`, `Deteksi Buah`, `Anggota Kelompok`, `Tentang Kami`), dengan ikon/logo/avatar dalam bentuk SVG vektor bersih.
- **Konvensi Kode**: Seluruh penamaan class, elemen/komponen, container, variabel, fungsi, parameter, dan CSS class ditulis dalam Bahasa Indonesia yang umum, ringkas, dan sederhana.

## 2. Arsitektur Backend (Bahasa Indonesia & Ringkas)

Model `runs/segment/coffee_seg/yolo26n_seg_640px/weights/best.pt` disalin ke `backend/model/yolo26n_seg_kopi.pt` (dan folder contoh uji ringkas ke `frontend/public/media/contoh_pct/`).

Struktur backend baru yang ramping:
- `backend/app/konfigurasi.py`: Memuat pengaturan path model, threshold `0.45`, `imgsz=640`, batas unggah (`10 MB`), dan CORS.
- `backend/app/skema/deteksi.py`: Skema Pydantic berbahasa Indonesia (`DiagnosisCitra`, `HasilRuangWarna`, `ObjekKopi`, `ResponsDeteksi`, `InfoModel`).
- `backend/app/layanan/perbaikan_citra.py`:
  - `perbaiki_citra_grayscale(citra_bgr, denoise="median")`: persis Cell 24 notebook (`medianBlur`/`GaussianBlur` 3x3 -> hitung `kecerahan`, `kontras`, `ketajaman` -> `Gamma` jika kecerahan `<95` / `>175` -> `CLAHE` kanal `L*` jika kontras `<45` -> `Sharpen` unsharp jika ketajaman `<100`).
- `backend/app/layanan/analisis_warna.py`:
  - Konstanta `KELAS_KEMATANGAN`, `LABEL_KEMATANGAN_ID`, `PETA_WARNA_RGB`.
  - Fungsi `analisis_rgb`, `analisis_hsv`, `analisis_lab`, `tentukan_kematangan` persis Cell 26–28 notebook.
- `backend/app/layanan/layanan_deteksi.py`:
  - Memuat model `YOLO26n-seg` sekali saat startup.
  - Menjalankan `model.predict(source=citra_perbaikan, imgsz=640, conf=0.45, device="cpu")`.
  - Mengekstrak poligon `res.masks.xy`, erosi `1px` (`3x3`), klasifikasi RGB/HSV/CIELAB, serta cek `menyentuh_tepi` (`<=4px`), `objek_kecil` (`<1%`), `berdekatan` (dilasi `9x9`), dan `verifikasi_pengguna`.
  - Mengembalikan JSON persis struktur `web_objects` + `diagnosis` + gambar base64 (`citra_asli`, `citra_grayscale`, `citra_perbaikan`).
- `backend/app/rute/api.py` & `backend/app/utama.py`:
  - `GET /kesehatan` (plus alias `/health` agar script launcher lokal tetap kompatibel)
  - `GET /api/info-model`
  - `POST /api/deteksi-gambar`

Modul lama (`cherrypicker`, `ai_explainer`, `fruit_veg_35_classes`, `sequential_detector`, `model_registry` lama) dibersihkan agar backend ringkas dan mudah dirawat.

## 3. Arsitektur Frontend (`FRUITSCAN`)

Seluruh file frontend berada di `frontend/src/` dengan nama Bahasa Indonesia:
- `frontend/src/data/kontenFruitscan.ts`: Teks Kopi Arabika, 5 fase buah kopi (`Matang`, `Setengah Matang`, `Lewat Matang`, `Mentah`, `Kering / Cacat`), daftar foto contoh PCT, 4 placeholder `Anggota Kelompok` (`NAMA` / `NPM`), serta konten modal `Informasi` & `Fitur Kami`.
- `frontend/src/komponen/IkonVektor.tsx`: Kumpulan ikon & aset SVG bersih (logo `FRUITSCAN`, ikon menu Beranda/Jenis Buah/Deteksi/Kelompok/Tentang Kami, ikon pil hero kaca pembesar/petir/perisai, ikon Upload/Kamera, dan ilustrasi kartu Anggota Kelompok).
- `frontend/src/komponen/BilahNavigasi.tsx`: Floating pill putih di atas dengan status aktif mengikuti scroll (`IntersectionObserver`).
- `frontend/src/komponen/BagianBeranda.tsx`: Hero persis `1.jpg` (`DETEKSI WARNA PADA BUAH ANDA`, latar daun & biji kopi dengan micro-parallax tipis berbasis `transform: translate3d` yang mati otomatis pada `prefers-reduced-motion`, plus pil putih 3 keunggulan di bagian bawah).
- `frontend/src/komponen/BagianKopiArabika.tsx`: Kartu putih sudut kanan membulat + foto Arabika + tombol `SELENGKAPNYA` (`2.jpg`).
- `frontend/src/komponen/BagianFaseKopi.tsx`: 5 kartu fase kematangan lengkap sesuai notebook dengan gaya foto sudut asimetris berbentuk daun persis `6.jpg`.
- `frontend/src/komponen/BagianDeteksiBuah.tsx` + `KanvasSegmentasi.tsx`:
  - Keadaan awal sama persis `3.jpg` (foto ceri kopi di kiri, tombol `Upload Foto` hijau limau & `Buka Kamera` hijau tua di kanan, serta pemilih cepat foto contoh uji).
  - Saat hasil deteksi tersedia: panel diagnosis preprocessing (pilihan tampilan `Hasil Perbaikan` / `Gambar Asli` / `Grayscale`), tab metode warna (`RGB` / `HSV` / `CIELAB`), kanvas poligon SVG interaktif (klik buah untuk memilih), kartu perbandingan 3 ruang warna persis Cell 34 notebook, serta tabel daftar seluruh objek terdeteksi.
- `frontend/src/komponen/BagianAnggota.tsx`: Seksi `Anggota Kelompok` persis `4.jpg` (4 kartu hijau zaitun muda + pita bawah hijau zaitun).
- `frontend/src/komponen/BagianTentangKami.tsx`: Footer foto cabang kopi dengan kartu kaca buram terang `FRUITSCAN`, kolom `Informasi` & `Fitur Kami`, dan `© 2026` persis `5.jpg`.
- `frontend/src/komponen/ModalInformasi.tsx`: Modal ringkas saat tombol `SELENGKAPNYA` atau tautan `Informasi` / `Fitur Kami` diklik.
- `frontend/src/gaya.css`: Token warna `#EBF4D7`, `#1B5E27`, `#74CE20`, `#5F7D2C`, `#FFFFFF`, layout responsif, dan transisi halus tanpa jank.

## 4. Strategi Verifikasi

1. **Uji Unit & Integrasi Backend (`pytest`)**: Memastikan `perbaiki_citra_grayscale`, `analisis_rgb`, `analisis_hsv`, `analisis_lab`, `tentukan_kematangan`, dan endpoint `/api/deteksi-gambar` menghasilkan nilai yang sama persis dengan fungsi di `coffee_fruit_ripeness.ipynb` pada gambar uji `PROGRES PROYEK PCT`.
2. **Uji Frontend (`vitest` & `tsc --noEmit` & `vite build`)**: Memastikan pemetaan data deteksi, seleksi poligon, dan build produksi bebas error.
3. **Inspeksi Visual Browser (`impeccable` + Playwright)**: Menjalankan dev/preview server, mengecek tangkapan layar desktop (`1366x768`) dan mobile, menguji interaksi klik upload contoh, pergantian tab `RGB`/`HSV`/`CIELAB`, klik poligon buah, dan modal `SELENGKAPNYA`.
