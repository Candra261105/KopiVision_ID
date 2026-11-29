# CherryPicker Dark Roaster Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengintegrasikan model deteksi kematangan ceri kopi `Didi1316/CherryPicker` (`YOLOv8s`, 5 kelas) ke backend FastAPI dan membangun ulang frontend dari nol menjadi web 1 halaman parallax scrolling bergaya *Dark Roaster Lab*.

**Architecture:** Backend mengunduh bobot `models/best.pt` dari `Didi1316/CherryPicker` sebagai `models/cherrypicker_coffee.pt` dengan `.gate.json` berstatus `eligible`, lalu memperluas `config.py`, `model_registry.py`, dan `prediction_service.py` agar 5 kelas ceri kopi (`ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`) terpetakan akurat lengkap dengan crop & indikator HSV. Frontend lama diganti total menjadi 1 halaman parallax 4 bab (*Hero Lab Parallax*, *Spektrum 5 Fase Sticky Split*, *Studio Inspeksi CherryPicker*, dan *Catatan Lapangan*) yang berkomunikasi dengan endpoint `/api/model-info`, `/api/predict/image`, dan `/api/explain`.

**Tech Stack:** Python 3.12, FastAPI, Ultralytics YOLOv8s, Pydantic, pytest, React 19, TypeScript 7, Vite 8, Vitest, Vanilla CSS (Parallax `requestAnimationFrame` + `IntersectionObserver`).

**Spec:** Ringkasan desain Opsi B (*Dark Roaster Lab*) yang disetujui pada sesi 2026-11-29.

## Global Constraints

- Semua teks UI, pesan error, dan label kelas berbahasa Indonesia yang jelas, jujur, dan ringkas.
- Kelas target wajib persis mengikuti `Didi1316/CherryPicker`: `ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`.
- Tidak boleh memalsukan metrik atau menyembunyikan keterbatasan model (mAP@0.5 91,2% pada domain buah kopi di ranting; tidak menilai biji sangrai atau penyakit daun).
- Frontend wajib 1 halaman parallax scrolling penuh dengan dukungan `prefers-reduced-motion`, tanpa library berat tambahan yang memperlambat build/runtime.
- Semua command `npm` di Windows dijalankan melalui `cmd /c npm ...` dan Python backend melalui `uv run ...`.

## Review Focus

- Model `cherrypicker_coffee.pt` yang diunduh bisa memiliki variasi kapitalisasi/urutan `model.names` — test runtime wajib memverifikasi seluruh 5 kelas terdeteksi tanpa mismatch di `model_registry.py`.
- `split_label("ripe", None)` tidak boleh bentrok dengan prefix/suffix `PRODUCTION_FRUIT_NAMES` (`cherry` tidak boleh memakan label kopi).
- Gambar kosong, upload gagal, atau kamera ditolak browser harus menampilkan pesan jujur di Studio Inspeksi tanpa crash.
- Mode **Action View** di frontend harus konsisten dengan tabel CherryPicker: `ripe` -> *Petik Sekarang* (hijau), `overripe` & `diseased` -> *Buang Segera* (merah), `semi_ripe` & `unripe` -> *Biarkan Matang* (disembunyikan pada Action View, tampil pada mode Semua Kelas).
- Tata letak 1 halaman parallax harus bersih tanpa horizontal overflow maupun overlap pada layar desktop (1280px) maupun mobile (390px).

---

### Task 1: Unduh Bobot & Gate `CherryPicker` (`models/cherrypicker_coffee.pt`)

**Files:**
- Create: `models/cherrypicker_coffee.pt` (download from GitHub)
- Create: `models/cherrypicker_coffee.gate.json`
- Test: `backend/tests/test_cherrypicker_model.py`

**Interfaces:**
- Consumes: `app.services.model_registry.load_runtime`
- Produces: Bobot tervalidasi `models/cherrypicker_coffee.pt` dan `models/cherrypicker_coffee.gate.json` dengan 5 kelas (`ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`).

- [ ] **Step 1: Unduh bobot `best.pt` CherryPicker dan verifikasi kelas aktual**

Unduh `https://raw.githubusercontent.com/Didi1316/CherryPicker/main/models/best.pt` ke `models/cherrypicker_coffee.pt`, lalu periksa `YOLO("models/cherrypicker_coffee.pt").names` dan ukuran file (~21,47 MB).

- [ ] **Step 2: Write the failing test for CherryPicker gate loading**

Buat `backend/tests/test_cherrypicker_model.py` dengan test `test_load_runtime_with_cherrypicker_model()` yang memastikan `load_runtime(Path("models/cherrypicker_coffee.pt"), confidence_threshold=0.45)` menghasilkan `model_loaded is True`, `mode == "custom"`, dan `set(runtime.class_names) == {"ripe", "semi_ripe", "unripe", "overripe", "diseased"}`.

- [ ] **Step 3: Run test to verify it fails (before gate file exists)**

Run: `uv run pytest backend/tests/test_cherrypicker_model.py::test_load_runtime_with_cherrypicker_model -v`
Expected: FAIL (`model_loaded is False`, karena `cherrypicker_coffee.gate.json` belum ada).

- [ ] **Step 4: Buat `models/cherrypicker_coffee.gate.json`**

Tulis JSON gate resmi (`status: "eligible"`, `model: "YOLOv8s"`, `weights: "models/cherrypicker_coffee.pt"`, `source: "GitHub Didi1316/CherryPicker"`, `classes`: sesuai urutan aktual di `model.names`, `metrics: {"map50": 0.912, "imgsz": 640}`).

- [ ] **Step 5: Run test to verify it passes**

Run: `uv run pytest backend/tests/test_cherrypicker_model.py::test_load_runtime_with_cherrypicker_model -v`
Expected: PASS

---

### Task 2: Integrasi Backend Kopi (`config.py`, `prediction_service.py`, `main.py`)

**Files:**
- Modify: `backend/app/config.py:23-34`
- Modify: `backend/app/services/prediction_service.py`
- Modify: `backend/app/main.py:25-33`
- Modify: `backend/tests/test_api.py:28-35`
- Test: `backend/tests/test_cherrypicker_model.py`

**Interfaces:**
- Consumes: `ModelRuntime` dari `load_runtime()`
- Produces:
  - `COFFEE_CHERRY_NAMES: dict[str, str]` & `COFFEE_HARVEST_ACTIONS: dict[str, str]` di `prediction_service.py`
  - `load_settings()` memprioritaskan `models/cherrypicker_coffee.pt` bila `FRUITVISION_MODEL_PATH` kosong
  - `PredictionResponse` dengan nama Indonesia per fase ceri kopi + crop & `color_indicator` aktif untuk deteksi kopi

- [ ] **Step 1: Write failing tests in `backend/tests/test_cherrypicker_model.py`**

Tambahkan unit test:
1. `test_cherrypicker_prediction_localizes_five_coffee_classes()` — memverifikasi `ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased` dipetakan ke nama Indonesia (`Ceri Matang`, `Setengah Matang`, `Mentah`, `Terlalu Matang`, `Berpenyakit`), `crop_image` terisi saat `stable_detection_ids=True`, `color_indicator` terisi, dan pesan limitasi menyebut CherryPicker/buah kopi.
2. `test_load_settings_prefers_cherrypicker_by_default(monkeypatch)` — memastikan tanpa `FRUITVISION_MODEL_PATH`, `load_settings().model_path.name == "cherrypicker_coffee.pt"`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `uv run pytest backend/tests/test_cherrypicker_model.py -v`
Expected: FAIL pada lokalisasi kopi dan `load_settings`.

- [ ] **Step 3: Implement backend coffee support**

1. Di `backend/app/config.py`: cek `(root / "models" / "cherrypicker_coffee.pt").is_file()` sebelum fallback ke `fruit_veg_yolo11m.pt`.
2. Di `backend/app/services/prediction_service.py`:
   - Tambahkan konstanta `COFFEE_CHERRY_CLASSES = ("ripe", "semi_ripe", "unripe", "overripe", "diseased")` dan `COFFEE_CHERRY_NAMES` + `STAGE_NAMES["semi_ripe"] = "setengah matang"`, `STAGE_NAMES["diseased"] = "berpenyakit"`.
   - Di `PredictionService.__init__`, saat `set(self.class_names) == set(COFFEE_CHERRY_CLASSES)`, gunakan `COFFEE_CHERRY_NAMES` untuk `self.fruit_names` dan tandai `self.is_coffee_model = True`.
   - Di `PredictionService._limitation()` & empty message & `_capabilities()`, berikan deskripsi spesifik CherryPicker (deteksi 5 fase kematangan ceri kopi, mAP@0.5 91,2%, tidak menilai biji sangrai/daun) ketika `is_coffee_model` aktif.
3. Di `backend/app/main.py`: aktifkan `stable_detection_ids = runtime.class_names == ("tomato", "pumpkin", "lemon") or set(runtime.class_names) == set(COFFEE_CHERRY_CLASSES)` sehingga setiap ceri kopi mendapat ID stabil, crop preview, dan analisis warna HSV.
4. Di `backend/tests/test_api.py`: sesuaikan `test_model_info_exposes_training_classes` agar memvalidasi kelas model aktif (`ripe` ada jika CherryPicker aktif, atau `len(classes) >= 3`).

- [ ] **Step 4: Run all backend tests**

Run: `uv run pytest backend/tests/ -v`
Expected: Semua test PASS (0 failed).

- [ ] **Step 5: Commit backend CherryPicker integration**

```bash
git add models/cherrypicker_coffee.pt models/cherrypicker_coffee.gate.json backend/
git commit -m "feat(backend): integrate CherryPicker coffee cherry model"
```

---

### Task 3: Domain & Parallax Helpers Frontend (TDD)

**Files:**
- Create: `frontend/src/lib/cherryPhases.ts`
- Create: `frontend/src/lib/cherryPhases.test.ts`
- Create: `frontend/src/lib/parallax.ts`
- Create: `frontend/src/lib/parallax.test.ts`
- Keep/Update: `frontend/src/lib/boxes.ts` & `frontend/src/lib/boxes.test.ts`

**Interfaces:**
- Produces:
  - `CHERRY_PHASES`: metadata 5 kelas (`id`, `labelId`, `actionKey`, `actionLabel`, `colorHex`, `description`, `harvestNote`)
  - `summarizeHarvest(detections: Detection[]): HarvestSummary`
  - `filterDetectionsByView(detections: Detection[], viewMode: "all" | "action"): Detection[]`
  - `computeParallaxOffset(scrollY: number, speed: number, reducedMotion: boolean): number`

- [ ] **Step 1: Write failing tests (`cherryPhases.test.ts` & `parallax.test.ts`)**

Uji:
- `summarizeHarvest` menghitung tepat jumlah `pickNow` (`ripe`), `leaveAlone` (`semi_ripe`, `unripe`), dan `removeNow` (`overripe`, `diseased`).
- `filterDetectionsByView(..., "action")` hanya mempertahankan `ripe`, `overripe`, dan `diseased` (sesuai `ACTION_MAP` di `CherryPicker/inference/draw_utils.py`).
- `computeParallaxOffset` mengembalikan `0` saat `reducedMotion === true` dan `scrollY * speed` saat `false`.

- [ ] **Step 2: Run Vitest to verify tests fail**

Run: `cmd /c npm --prefix frontend test`
Expected: FAIL (`Cannot find module './cherryPhases'` / `'./parallax'`).

- [ ] **Step 3: Implement `cherryPhases.ts` and `parallax.ts`**

Implementasikan modul bersih dengan strict TypeScript tanpa `any`.

- [ ] **Step 4: Run Vitest to verify tests pass**

Run: `cmd /c npm --prefix frontend test`
Expected: PASS.

---

### Task 4: Rebuild Total Frontend 1-Halaman Parallax (`Dark Roaster Lab`)

**Files:**
- Modify: `frontend/index.html`
- Replace: `frontend/src/styles.css`
- Replace: `frontend/src/App.tsx`
- Create/Replace in `frontend/src/components/`:
  - `Navbar.tsx`
  - `HeroParallax.tsx`
  - `MaturitySpectrum.tsx`
  - `InspectionStudio.tsx`
  - `DetectionCanvas.tsx`
  - `FieldNotesFooter.tsx`
- Delete obsolete files from old multi-commodity UI (`CommodityModal.tsx`, `StatusBanner.tsx`, `ResultPanel.tsx`, `ObjectCropSelector.tsx`, `ColorIndicatorChart.tsx`, `CameraPanel.tsx`, `lib/capabilities.ts`, `lib/objectSelection.ts`, `lib/resultMessages.ts` beserta test lamanya jika digantikan).

**Interfaces:**
- Consumes: `api.ts` (`fetchModelInfo`, `predictImage`, `explainInspection`), `cherryPhases.ts`, `parallax.ts`, `boxes.ts`.
- Produces: Web app 1 halaman parallax scrolling *Dark Roaster Lab* siap produksi (`npm run build` sukses tanpa error TS).

- [ ] **Step 1: Bersihkan komponen & helper UI lama yang tidak relevan**

Hapus file komponen lama agar tidak menyisakan kode mati multi-sayur di `frontend/src/`.

- [ ] **Step 2: Update `frontend/index.html` dan buat `frontend/src/styles.css`**

Siapkan palet *Dark Roaster Lab* (`#0E100F`, `#141210`, `#1B1917`, `#FBFAF3`, `#C9A24D`), tipografi (`Playfair Display`, `Space Grotesk`, `JetBrains Mono`), grid kalibrasi halus, layout sticky split, panel Studio Inspeksi, serta media query mobile + `prefers-reduced-motion`.

- [ ] **Step 3: Bangun komponen-komponen 1-halaman parallax**

1. `Navbar.tsx`: bar tipis sticky transparan-blur dengan navigasi anchor (`#hero`, `#spektrum`, `#studio`, `#catatan`) + indikator status model aktif.
2. `HeroParallax.tsx`: layer parallax multi-kecepatan (cahaya kilau sangrai, grid lab, ilustrasi vektor ranting ceri kopi berlapis, judul editorial besar, tombol CTA ke `#studio`).
3. `MaturitySpectrum.tsx`: sticky split kiri-kanan; sisi kiri menempel memperlihatkan spesimen ceri kopi yang warna/label aksinya mengikuti kartu fase yang sedang di-scroll di kanan.
4. `DetectionCanvas.tsx` & `InspectionStudio.tsx`: upload drag-and-drop, kamera live (mulai/jeda/jepret), toggle **Semua Kelas** vs **Action View**, kanvas overlay presisi dengan sorot objek aktif, ringkasan 3 keputusan panen (*Petik*, *Biarkan*, *Buang*), metrik pencahayaan gambar, rincian crop + bar HSV per ceri, serta tombol analisis penjelasan AI (`/api/explain`) bila aktif.
5. `FieldNotesFooter.tsx` & `App.tsx`: bagian catatan lapangan jujur + penggabungan 4 bab parallax dalam satu halaman + scroll listener `requestAnimationFrame`.

- [ ] **Step 4: Run frontend unit tests & production build**

Run: `cmd /c npm --prefix frontend test && cmd /c npm --prefix frontend run build`
Expected: Semua test PASS dan `tsc --noEmit && vite build` sukses bersih.

- [ ] **Step 5: Commit frontend rebuild**

```bash
git add frontend/
git commit -m "feat(frontend): rebuild single-page Dark Roaster Lab parallax UI for CherryPicker"
```

---

### Task 5: Verifikasi End-to-End (Backend + Frontend Live + Playwright Audit)

**Files:**
- Verify only (tidak menambah file sampah ke repo; file uji sementara hanya di `Temp\antigravity`).

- [ ] **Step 1: Jalankan seluruh test suite proyek**

Run: `uv run pytest backend/tests/ -v` dan `cmd /c npm --prefix frontend test`
Expected: Seluruh test backend dan frontend PASS.

- [ ] **Step 2: Jalankan backend & frontend lokal sementara dan uji inferensi nyata**

1. Jalankan uvicorn di `127.0.0.1:8000` dan Vite di `127.0.0.1:5173`.
2. Verifikasi `/api/model-info` mengembalikan `cherrypicker_coffee.pt` dengan 5 kelas kopi.
3. Uji `/api/predict/image` menggunakan gambar ceri kopi nyata (unduh contoh dari repositori CherryPicker/Wikimedia ke `Temp\antigravity` bila perlu, lalu hapus setelah uji) atau cek respons lengkapnya.
4. Buka halaman di Playwright (`1280x800` desktop & `390x844` mobile), uji scroll parallax, upload foto ke Studio Inspeksi, toggle *Semua Kelas* vs *Action View*, pastikan `0` console error, `0` failed network request, dan tidak ada horizontal overflow.
5. Matikan server sementara setelah verifikasi selesai (atau laporkan port jika perlu).
