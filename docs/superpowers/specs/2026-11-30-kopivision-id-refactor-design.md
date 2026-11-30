# Desain Penyesuaian KopiVision ID (Repository, Komponen, CSS & Penyederhanaan Kode)

Tanggal: 2026-11-30  
Pendekatan terpilih: **A — Ubah menyeluruh di frontend, penamaan identitas, skrip, dan dokumentasi ke Bahasa Indonesia yang sederhana; kontrak API backend tetap kompatibel**

## 1. Tujuan & Alasan
- Menyesuaikan nama repository GitHub dan folder lokal dari `FruitVision_ID` menjadi **`KopiVision_ID`** agar langsung mencerminkan fungsi web sebagai detektor kematangan ceri kopi.
- Mengganti nama komponen React, file utilitas, tipe TypeScript internal, variabel CSS, dan nama class/container dari istilah Inggris/campuran (`.roaster-app`, `.apoc-btn`, `.hero2`, `.bf-layer`, `.mani`, `.hs.apart`, `.perk`, `.tl-card`, `.dropzone`, `.bbox`) menjadi **Bahasa Indonesia yang umum dipakai programmer**.
- Menyederhanakan kode sesuai prinsip kode manusiawi: membuang file utilitas yang terlalu terpecah, kode mati, dan komentar/CSS yang tidak terpakai tanpa mengubah tampilan visual maupun presisi `toPercentBox()`.
- Memperbarui tes frontend dan mendorong seluruh perubahan ke GitHub (`Candra261105/KopiVision_ID`).

## 2. Pendekatan yang Dipertimbangkan
1. **Pendekatan A (Dipilih): Refactor menyeluruh ke Bahasa Indonesia di frontend, CSS, identitas aplikasi, skrip, dan dokumentasi, sementara kontrak API backend dan key model tetap stabil + fallback env var `KOPIVISION_* -> FRUITVISION_*`.**  
   - Kelebihan: semua komponen, container CSS, dan repositori bersih memakai Bahasa Indonesia yang konsisten, kode frontend lebih sederhana, tidak merusak bobot `cherrypicker_coffee.pt` maupun 154 unit test backend.  
   - Risiko: perlu memperbarui tes frontend & skrip Playwright agar memakai nama simbol/selector baru dan memindahkan sesi setelah rename folder lokal.
2. **Pendekatan B (Ditolak): Hanya ganti nama repo GitHub dan folder lokal, biarkan kode komponen/CSS tetap Inggris.**  
   - Alasan ditolak: tidak memenuhi permintaan user untuk menyesuaikan nama komponen, elemen/class CSS, dan menyederhanakan kode dalam Bahasa Indonesia.
3. **Pendekatan C (Ditolak): Ubah sekaligus route API dan key JSON backend ke Bahasa Indonesia.**  
   - Alasan ditolak: mematahkan kompatibilitas API yang ada, kontrak pengujian backend, dan pemetaan label bawaan model tanpa memberi manfaat nyata bagi pengguna akhir.

## 3. Batasan & Non-Tujuan
- **Tidak mengubah kontrak API backend**: route `/health`, `/api/model-info`, `/api/predict/image`, `/api/explain`, `/api/calibration-status`, key JSON respons (`class_name`, `confidence`, `box`, `inspection_id`, dll.), serta 5 label kelas bawaan bobot `cherrypicker_coffee.pt` (`ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`) tetap dipertahankan agar 154 unit test backend dan integrasi model tidak rusak.
- **Tidak mengubah tampilan visual, palet warna, animasi scroll, maupun foto kopi lokal** di `frontend/public/media/`.
- **Tidak menghapus atau mengedit arsip spek/rencana lama** di `docs/superpowers/` maupun berkas eksperimen untracked lama (`test_images_35_classes/`, `research/fetch_*35*.py`, `research/generate_35_classes_test_report.py`, dan branch remote `feature/tomato-pumpkin-lemon`).
- **Hapus sampel buah lama**: hapus 6 foto buah/sayur lama di `frontend/public/samples/` (`apple.jpg`, `banana.jpg`, `cabbage.jpg`, `orange.jpg`, `tomato.jpg`, `watermelon.jpg`) agar hasil build web (`dist/`) bersih khusus KopiVision.
- **Perbarui path folder riset**: ganti path keras `C:\Users\dragon\Downloads\FruitVision_ID` di `research/harvest_fruit_crops.py`, `research/resolution_sweep.py`, dan `research/yoloworld_prompt_sweep.py` menjadi root repo dinamis (`Path(__file__).resolve().parents[1]`), serta selaraskan rujukan `FruitVision_ID` di `data/README.md` dan `research/LOOP.md` (tanpa mengubah nama modul `fruitvision_loop.py` yang diimpor oleh tes lama maupun mematahkan `tests/test_end_to_end_smoke.py`).
- **Kepatuhan tata letak & akurasi**: presisi persentase bounding box pada `KanvasDeteksi`, `prefers-reduced-motion: reduce`, dan `0px` horizontal overflow di desktop (`1280px`) serta mobile (`390px`) harus tetap terjaga.

## 4. Peta Perubahan Identitas, Repository & Folder
| Bagian | Sebelumnya | Menjadi |
|---|---|---|
| Repository GitHub | `Candra261105/FruitVision_ID` | `Candra261105/KopiVision_ID` (via GitHub API `PATCH /repos/...`) |
| Remote `origin` | `https://github.com/Candra261105/FruitVision_ID.git` | `https://github.com/Candra261105/KopiVision_ID.git` |
| Folder lokal | `C:\Users\dragon\Downloads\FruitVision_ID` | `C:\Users\dragon\Downloads\KopiVision_ID` |
| Merek UI & judul HTML/paket | `CHERRYPICKER · LAB`, `CherryPicker Lab — ...`, `fruitvision-id-frontend` | `KOPIVISION · ID`, `KopiVision ID — Deteksi Kematangan Ceri Kopi`, `kopivision-id-frontend` |
| Judul & pesan backend | `FastAPI(title="FruitVision ID")`, pesan fallback model, `"Detector custom aktif untuk tiga kelas..."` | `FastAPI(title="KopiVision ID")`, `"KopiVision ID belum memiliki bobot model"`, detail kemampuan melaporkan jumlah kelas aktif (atau umum saat jumlah belum diisi), serta prompt `AIExplainer` disesuaikan ke inspeksi ceri kopi *(Keputusan Implementer)* |
| Env var backend & `.env.example` | Hanya `FRUITVISION_*` (termasuk `FRUITVISION_AI_PROVIDER`) | Prioritaskan `KOPIVISION_*`, fallback otomatis ke `FRUITVISION_*` agar konfigurasi lama tetap jalan; `backend/.env.example` tetap di `backend/` memakai `KOPIVISION_MODEL_PATH=models\cherrypicker_coffee.pt` dan opsi `KOPIVISION_AI_*` *(Keputusan Implementer)* |
| Git ignore & staging | `.playwright-mcp/` belum masuk `.gitignore` | Tambahkan `.playwright-mcp/` ke `.gitignore`; lakukan `git add` selektif agar artefak untracked eksperimen lama tidak ikut ter-commit *(Keputusan Implementer)* |
| Skrip uji browser (`smoke.py`, `visual_verify.py`) | Env `FRUITVISION_CHROMIUM`, screenshot `fruitvision-smoke.png`, mock `tomato` & `#fruit-upload` | Prioritaskan `KOPIVISION_CHROMIUM` (fallback `FRUITVISION_CHROMIUM`), output `kopivision-smoke.png`; `smoke.py` menguji live backend (`cherrypicker_coffee.pt`) + Vite (`1280px` & `390px`, klik contoh, cek kotak deteksi & `0px` overflow), sedangkan `visual_verify.py` menguji mock 5 fase ceri kopi di `1280px`, `768px`, dan `390px` dengan cek `0px` overflow *(Keputusan Implementer)* |
| Skrip launcher, downloader & riset | `run_all.cmd`, `download_cherrypicker_model.py`, `README.md`, `models/README.md`, `data/README.md`, `research/LOOP.md`, `research/*sweep*.py`, `research/harvest_fruit_crops.py` | Judul jendela `KopiVision backend/frontend`, User-Agent `KopiVisionID/1.0`, path keras `FruitVision_ID` diganti `Path(__file__).resolve().parents[1]`, dokumen merujuk `KopiVision_ID` |

Catatan pemindahan folder lokal: di Windows, berkas pembungkus dalam `.venv\Scripts\` (seperti `activate` atau `pytest.exe`) merekam path lama `FruitVision_ID`, sementara `.venv\Scripts\python.exe` membaca `pyvenv.cfg` secara relatif. Perintah backend dijalankan lewat `.venv\Scripts\python.exe -m uvicorn ...` dan `.venv\Scripts\python.exe -m pytest ...`, serta `session_move` dipakai setelah memindahkan folder agar direktori kerja sesi ikut pindah ke `C:\Users\dragon\Downloads\KopiVision_ID`.

## 5. Peta Penamaan Komponen, Modul & Penyederhanaan Frontend
### 5.1 Komponen React (`frontend/src/components/`)
| File lama | File & komponen baru | Peran |
|---|---|---|
| `Navbar.tsx` | `NavigasiAtas.tsx` (`NavigasiAtas`) | Pita status model dan bar navigasi sticky |
| `HeroParallax.tsx` | `BagianHero.tsx` (`BagianHero`) | Bagian pembuka, biji/ceri melayang, dan galeri dua lajur |
| `ScrollManifesto.tsx` | `BagianPrinsip.tsx` (`BagianPrinsip`) | Teks prinsip panen yang menyala bertahap saat di-scroll |
| `MaturitySpectrum.tsx` | `SpektrumFase.tsx` (`SpektrumFase`) | Seksi oranye gulir horizontal 5 fase ceri + Mode Panen |
| `WorkflowStory.tsx` | `AlurKebun.tsx` (`AlurKebun`) | Empat kartu miring alur kerja lapangan |
| `InspectionStudio.tsx` | `StudioDeteksi.tsx` (`StudioDeteksi`) | Pilihan foto contoh, unggah/kamera, ringkasan panen, detail objek |
| `DetectionCanvas.tsx` | `KanvasDeteksi.tsx` (`KanvasDeteksi`) | Panggung gambar dan lapisan kotak deteksi persentase |
| `FieldNotesFooter.tsx` | `CatatanKaki.tsx` (`CatatanKaki`) | Kaki halaman berisi spesifikasi model dan batas penggunaan |

### 5.2 Utilitas & Tipe (`frontend/src/`)
- `types.ts` -> `tipe.ts`: gunakan nama tipe TypeScript Indonesia (`Kotak`, `PenilaianKondisi`, `IndikatorWarna`, `HasilDeteksi`, `LaporanKualitas`, `StatusKemampuan`, `PenjelasanAI`, `ResponsPrediksi`, `InfoModel`) sambil mempertahankan nama properti JSON yang cocok dengan backend (`class_name`, `confidence`, `box`, `review_status`, `inspection_id`, dll.).
- `api.ts`: ubah nama fungsi ekspor menjadi `ambilInfoModel`, `deteksiGambar`, `mintaPenjelasanAI`.
- `lib/cherryPhases.ts` -> `lib/faseCeri.ts`: `FASE_CERI`, `FOTO_CONTOH`, `ambilInfoFase`, `ringkasPanen`, `saringDeteksi`, `ModeTampilan` (`"semua" | "panen"`). Salinan teks UI yang memakai istilah Inggris campur seperti `"Action View"` disederhanakan menjadi **`Mode Panen`** (dan di footer/navbar memakai **`KOPIVISION · ID`**) agar lebih wajar bagi pengguna Indonesia.
- `lib/scrollMotion.ts` + `lib/parallax.ts` -> digabung menjadi `lib/gerakScroll.ts`: menyatukan `hitungGeserParalaks`, `hitungProgresBagian`, `hitungKataMenyala`, `hitungJalurHorizontal`, dan `hitungMiringKartu`. File `parallax.ts`, fungsi yatim `clampProgress`, dan `parallax.test.ts` dihapus.
- `lib/boxes.ts` -> `lib/kotakDeteksi.ts`: fokus pada `kePersenKotak(kotak)` (rumus clamp `0..1` dan pembulatan `0.01%` tetap identik dengan `toPercentBox()`). Fungsi yatim `toCanvasBox` dihapus.

### 5.3 Gaya CSS (`frontend/src/styles.css`)
Seluruh CSS variable, `@keyframes`, dan class/container diganti ke nama Bahasa Indonesia yang ringkas dan seragam, tanpa mengubah aturan layout/visual:
- **Token `:root`**: `--krem-kertas`, `--krem-hangat`, `--hitam-arang`, `--hitam-panel`, `--hitam-kartu`, `--hitam-dasar`, `--oranye-kopi`, `--oranye-cerah`, `--teks-gelap`, `--teks-gelap-redup`, `--teks-terang`, `--teks-terang-redup`, `--garis-gelap`, `--garis-terang`, `--huruf-judul`, `--huruf-isi`, `--huruf-kode`, `--kurva-halus`.
- **Keyframes**: `@keyframes goyang-biji`, `@keyframes sapuan-biji`, `@keyframes apung-biji`, `@keyframes lajur-naik`, `@keyframes lajur-turun`, `@keyframes muncul-naik`, `@keyframes panel-masuk`. `@keyframes pt-word` yang tidak terpakai dihapus.
- **Class container & elemen utama**:
  - Umum: `.wadah-aplikasi`, `.tombol` (`--oranye`, `--krem`, `--garis-gelap`, `--kecil`), `.label-bagian` (`--gelap`), `.pembatas-sobekan`.
  - Navigasi: `.kepala-situs`, `.pita-status`, `.titik-status` (`--siap`, `--galat`), `.navigasi` (`__merek`, `__logo`, `__tautan`).
  - Hero: `.hero`, `.lapisan-biji`, `.biji-melayang` (`--sapuan`, `--goyang`), `.hero__kisi`, `.hero__teks`, `.hero__judul`, `.hero__baris`, `.hero__kata` (`--d1..d3`), `.hero__sorot`, `.hero__subjudul`, `.hero__aksi`, `.hero__statistik`, `.hero__galeri`, `.hero__lajur` (`--naik`, `--turun`), `.hero__kartu-foto`, `.hero__keterangan-foto`.
  - Prinsip: `.prinsip`, `.prinsip__tahan`, `.prinsip__label`, `.prinsip__teks`, `.kata-prinsip` (`--sorot`, `.menyala`), `.prinsip__pengukur`, `.prinsip__bilah`, `.prinsip__isi-bilah`.
  - Spektrum: `.spektrum`, `.spektrum__tahan`, `.spektrum__kepala`, `.spektrum__judul`, `.spektrum__petunjuk`, `.spektrum__jalur`, `.kartu-fase` (`--aktif`, `__gambar`, `__isi`, `__atas`, `__lencana`, `__nomor`, `__judul`, `__deskripsi`, `__catatan`), `.sorotan-fase` (`__kotak`, `__info`, `__foto-kecil`).
  - Alur kebun: `.alur-kebun`, `.alur-kebun__dalam`, `.alur-kebun__kepala`, `.alur-kebun__kisi`, `.kartu-alur` (`__gambar`, `__isi`, `__langkah`).
  - Studio & kanvas: `.studio`, `.studio__wadah`, `.studio__kepala`, `.daftar-contoh` (`__label`), `.tombol-contoh` (`--aktif`), `.bilah-alat`, `.pilihan-grup` (`.aktif`), `.area-unggah` (`--aktif`, `__tombol`), `.kotak-kamera` (`__kontrol`), `.spanduk-status` (`--galat`), `.kisi-studio`, `.panel-studio` (`--samping`), `.kepala-panel`, `.lencana-kode`, `.sakelar-gambar` (`.aktif`), `.catatan-panel`, `.kanvas-kosong`, `.kanvas-deteksi` (`__panggung`, `__lapisan`), `.kotak-deteksi` (`--dipilih`, `__label`), `.ringkasan-panen`, `.kartu-panen` (`--petik`, `--biarkan`, `--buang`), `.detail-deteksi`, `.kartu-objek__kepala`, `.pil-aksi`, `.kartu-objek__isi`, `.potongan-objek`, `.meta-objek`, `.teks-peringatan`, `.batang-hsv` (`__label`, `__jalur`), `.daftar-deteksi` (`__item`, `--dipilih`), `.baris-deteksi__kiri`, `.baris-deteksi__kanan`, `.titik-warna`, `.strip-kualitas`, `.kotak-penjelasan-ai`.
  - Kaki situs: `.kaki-situs`, `.kaki-situs__dalam`, `.kaki-situs__kepala`, `.kisi-spesifikasi`, `.kartu-spesifikasi`, `.kaki-situs__bawah`.
  - Kode mati `.class-breakdown*` dihapus dari stylesheet.

### 5.4 Penyederhanaan Gaya Kode & Ruang Gerak Implementasi
- Hapus komentar banner `====` dan komentar yang hanya mengulang nama simbol/komponen; pertahankan komentar hanya untuk alasan non-jelas (alasan scroll mobile, penyesuaian awal nyala kata, fallback env var).
- Hindari pembungkusan helper satu baris yang tidak diperlukan dan pastikan prop/state langsung mencerminkan domain kopi.
- **Diserahkan ke implementer**: penyesuaian detail ID anchor internal (`#prinsip`, `#spektrum`, `#alur`, `#studio`, `#catatan`), nama variabel/prop lokal di dalam tiap komponen, dan penyelarasan `package-lock.json` setelah mengubah `"name"` di `frontend/package.json`.

## 6. Verifikasi & Pengiriman ke GitHub
1. **Unit test frontend (Vitest)**: perbarui ke `faseCeri.test.ts`, `gerakScroll.test.ts`, dan `kotakDeteksi.test.ts`, pastikan lulus 100%, serta `tsc --noEmit && vite build` sukses.
2. **Backend test (`pytest`)**: cek judul baru `/docs` / fallback env var `KOPIVISION_*` + `FRUITVISION_*`, pastikan seluruh suite (`154+` test) lulus.
3. **Browser smoke & visual test (Playwright)**: perbarui `frontend/tests/smoke.py` dan `frontend/tests/visual_verify.py` sesuai selector dan UI KopiVision ID, lalu uji pada server lokal (desktop `1280px` & mobile `390px`, `0px` overflow, gambar contoh terdeteksi & kotak tergambar, lalu hentikan server uji).
4. **Rename GitHub & Folder Lokal + Push**:
   - Commit semua perubahan di branch `main`.
   - Rename repository GitHub menjadi `KopiVision_ID` via REST API dan perbarui `remote.origin.url`.
   - Push ke `origin/main` dan verifikasi README remote.
   - Pindahkan folder lokal ke `C:\Users\dragon\Downloads\KopiVision_ID`, pindahkan sesi agent lewat `session_move`, lalu ulangi verifikasi cepat (`pytest`, `npm test`, `git status`).
