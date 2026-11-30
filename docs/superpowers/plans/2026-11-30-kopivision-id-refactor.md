# KopiVision ID Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah FruitVision_ID menjadi KopiVision_ID secara menyeluruh di identitas, frontend, skrip, dan dokumentasi tanpa memutus kontrak API backend atau tampilan web.

**Architecture:** Backend tetap melayani `models/cherrypicker_coffee.pt` dengan route dan key JSON lama, hanya menambah fallback env var `KOPIVISION_* -> FRUITVISION_*` serta pesan bermerek baru. Frontend diganti seluruhnya ke nama komponen, tipe, utilitas, selector CSS, dan teks Bahasa Indonesia, lalu tes browser membuktikan tampilan tidak berubah. Rename repo dan folder lokal dilakukan terakhir supaya semua task sebelumnya masih memakai path kerja yang sama.

**Tech Stack:** Python 3.11 + FastAPI + pytest, React 19 + TypeScript + Vite 8 + Vitest 5, Playwright Chromium, Git/GitHub REST API, PowerShell 5.1.

**Spec:** `docs/superpowers/specs/2026-11-30-kopivision-id-refactor-design.md`

## Global Constraints

- Branch kerja: `main`. Repo tujuan: `Candra261105/KopiVision_ID`. Folder lokal tujuan: `C:\Users\dragon\Downloads\KopiVision_ID`.
- Backend harus tetap melayani `/health`, `/api/model-info`, `/api/predict/image`, `/api/explain`, `/api/calibration-status` dengan key JSON yang sama (`class_name`, `confidence`, `box`, `review_status`, `inspection_id`, `original_image`, `enhanced_image`, `capabilities`, `quality`, `warnings`, `conditions`, `crop_image`, `color_indicator`).
- Lima key kelas model tidak boleh berubah: `ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`.
- Env var baru `KOPIVISION_*` wajib lebih diprioritaskan daripada `FRUITVISION_*`, dengan fallback otomatis ke nama lama.
- Tampilan, palet, foto di `frontend/public/media/`, dan animasi scroll tidak berubah. `prefers-reduced-motion: reduce` tetap mematikan gerak.
- Horizontal overflow harus `0px` di `1280px` dan `390px` (visual check juga `768px`).
- Presisi `kePersenKotak()` identik dengan `toPercentBox()`: clamp tiap koordinat ke `0..1`, non-finite menjadi `0`, lebar/tinggi `max(0, x2-x1)`, pembulatan `Math.round(nilai * 10000) / 100` lalu suffix `%`.
- `tests/test_end_to_end_smoke.py` tidak diubah dan wajib tetap lolos dengan assertions `"GPU T4"`, `"tomato-pumpkin-lemon-expanded.zip"`, `"best.pt"`, `"800"` di `docs/COLAB_EXPANDED_GUIDE.md`.
- Jangan mengubah nama `research/fruitvision_loop.py`, arsip lama di `docs/superpowers/`, `research/reports/`, branch remote `feature/tomato-pumpkin-lemon`, atau file untracked eksperimen 35 kelas.
- Hapus enam foto lama: `frontend/public/samples/{apple,banana,cabbage,orange,tomato,watermelon}.jpg`.
- PowerShell 5.1 menolak `&&`. Jalankan npm via `cmd /c npm --prefix frontend ...` dan Python via `.venv\Scripts\python.exe -m ...`.
- Seluruh `git add` bersifat selektif. Jangan pernah `git add -A`.

## Review Focus

- Konfigurasi lama tetap hidup saat `KOPIVISION_*` belum diset, tetapi variabel baru menang bila keduanya ada -> diuji Task 1 `test_env_priority_and_legacy_fallback`.
- Kontrak API dan lima key kelas tetap sama walaupun merek UI berubah -> diuji Task 1 (`test_model_info_exposes_training_classes` tetap lulus) dan Task 4 mock lima kelas kopi.
- Presisi kotak persentase tidak bergeser setelah `toPercentBox()` diganti `kePersenKotak()` -> diuji Task 2 dengan nilai desimal dan kasus di luar rentang.
- Reduced motion benar-benar menghentikan paralaks dan tidak ada scroll horizontal di desktop maupun mobile -> diuji Task 4 pada `1280px`, `390px`, dan konteks `reduced_motion="reduce"`.
- Path keras lama hilang, berkas untracked eksperimen tidak ikut commit, dan panduan Colab tidak kehilangan kata kunci uji -> diuji Task 5 dan dicek lagi pada preflight Task 6.

---

### Task 1: Backend, env fallback, dan .gitignore

**Files:**
- Modify: `backend/app/config.py`, `backend/app/main.py`, `backend/app/services/model_registry.py`, `backend/app/services/prediction_service.py`, `backend/app/services/ai_explainer.py`, `backend/.env.example`, `.gitignore`
- Create: `backend/tests/test_kopivision_branding.py`

**Interfaces:**
- Consumes: `Settings`, `load_settings()`, `ModelRuntime`, `PredictionResponse.capabilities`, `AIExplainer` yang sudah ada.
- Produces: helper privat `_env(primary: str, legacy: str, default: str) -> str`; `load_settings()` dengan prioritas `KOPIVISION_*`; `app.title == "KopiVision ID"`; `_capabilities(..., class_count: int | None = None)`; `AIExplainer.provider` membaca `KOPIVISION_AI_PROVIDER` lebih dulu.

- [ ] **Step 1: Tulis tes gagal**

```python
# backend/tests/test_kopivision_branding.py
from pathlib import Path

from app.config import load_settings
from app.main import app
from app.services.ai_explainer import AIExplainer, AIRequest
from app.services.model_registry import load_runtime
from app.services.prediction_service import _capabilities


def test_env_priority_and_legacy_fallback(monkeypatch) -> None:
    keys = ("MODEL_PATH", "CONFIDENCE", "CORS_ORIGINS", "AI_PROVIDER")
    for suffix in keys:
        monkeypatch.delenv(f"KOPIVISION_{suffix}", raising=False)
        monkeypatch.delenv(f"FRUITVISION_{suffix}", raising=False)

    monkeypatch.setenv("FRUITVISION_MODEL_PATH", "models/yolov8s-world.pt")
    monkeypatch.setenv("FRUITVISION_CONFIDENCE", "0.66")
    assert load_settings().model_path.name == "yolov8s-world.pt"
    assert load_settings().confidence_threshold == 0.66

    monkeypatch.setenv("KOPIVISION_MODEL_PATH", "models/cherrypicker_coffee.pt")
    monkeypatch.setenv("KOPIVISION_CONFIDENCE", "0.55")
    assert load_settings().model_path.name == "cherrypicker_coffee.pt"
    assert load_settings().confidence_threshold == 0.55


def test_backend_branding_and_class_count() -> None:
    assert app.title == "KopiVision ID"
    assert load_runtime(Path("models/tidak-ada.pt"), 0.45).name == "KopiVision ID belum memiliki bobot model"
    assert _capabilities(True, "custom", class_count=5).detector.detail == (
        "Detector custom aktif untuk 5 kelas dan sudah melewati gate."
    )
    assert "tiga kelas" not in _capabilities(True, "custom").detector.detail


def test_ai_explainer_uses_new_provider_and_coffee_prompt(monkeypatch) -> None:
    captured: dict[str, bytes] = {}

    def transport(_url: str, _headers: dict[str, str], body: bytes) -> bytes:
        captured["body"] = body
        return b'{"choices":[{"message":{"content":"{}"}}]}'

    monkeypatch.delenv("KOPIVISION_AI_PROVIDER", raising=False)
    monkeypatch.setenv("FRUITVISION_AI_PROVIDER", "groq")
    assert AIExplainer(api_key=None).provider == "groq"

    monkeypatch.setenv("KOPIVISION_AI_PROVIDER", "openrouter")
    assert AIExplainer(api_key=None).provider == "openrouter"

    AIExplainer(provider="openrouter", api_key="k", transport=transport).explain(
        AIRequest(detections=[{"class_name": "ripe", "confidence": 0.9}], quality_warnings=[])
    )
    assert "ceri kopi" in captured["body"].decode("utf-8")
```

- [ ] **Step 2: Jalankan tes untuk memastikan gagal**

Run: `.venv\Scripts\python.exe -m pytest backend/tests/test_kopivision_branding.py -q`  
Expected: FAIL karena modul/file belum ada dan `app.title` masih lama.

- [ ] **Step 3: Implementasi `config.py` dan `.env.example`**

Tambahkan `_env(primary, legacy, default) -> os.getenv(primary, os.getenv(legacy, default))` dan pakai untuk semua pembacaan `MODEL_PATH`, `CONFIDENCE`, `MAX_UPLOAD_BYTES`, `MAX_IMAGE_PIXELS`, `MAX_IMAGE_DIMENSION`, `MAX_CONCURRENT_INFERENCES`, `CORS_ORIGINS`, `AI_ENABLED`, `AI_MAX_CONCURRENT`, `AI_MAX_REQUESTS_PER_MINUTE`, `ALLOW_UNAPPROVED_CUSTOM`. Di `backend/.env.example`, ganti awalan menjadi `KOPIVISION_*`, set `KOPIVISION_MODEL_PATH=models\cherrypicker_coffee.pt`, dan sertakan opsi `KOPIVISION_AI_ENABLED`, `KOPIVISION_AI_PROVIDER`, `KOPIVISION_AI_MAX_CONCURRENT`, `KOPIVISION_AI_MAX_REQUESTS_PER_MINUTE` plus komentar singkat bahwa `FRUITVISION_*` masih diterima sebagai fallback.

- [ ] **Step 4: Implementasi pesan dan perilaku baru**

Di `main.py`: `FastAPI(title="KopiVision ID", version="0.1.0")`. Di `model_registry.py`: nama fallback menjadi `"KopiVision ID belum memiliki bobot model"`. Di `prediction_service.py`: tambahkan argumen `class_count: int | None = None` pada `_capabilities`, pakai `f"Detector custom aktif untuk {class_count} kelas dan sudah melewati gate."` bila diisi, jika tidak `"Detector custom aktif untuk kelas model aktif dan sudah melewati gate."`; teruskan `len(self.class_names)` dari kedua pemanggil di `predict()`. Di `ai_explainer.py`: provider memakai `_env`-style fallback (`KOPIVISION_AI_PROVIDER` lalu `FRUITVISION_AI_PROVIDER`, default `openrouter`) dan system prompt menyebut `"asisten penjelas inspeksi ceri kopi"`. Di `.gitignore`: tambahkan `.playwright-mcp/`.

- [ ] **Step 5: Jalankan seluruh tes backend**

Run: `.venv\Scripts\python.exe -m pytest backend/tests/ -q`  
Expected: PASS semua test; tidak ada assertion lama yang bergantung pada string `"tiga kelas"` atau judul lama.

- [ ] **Step 6: Commit selektif**

```powershell
git add backend/app/config.py backend/app/main.py backend/app/services/model_registry.py backend/app/services/prediction_service.py backend/app/services/ai_explainer.py backend/.env.example .gitignore backend/tests/test_kopivision_branding.py
git commit -m "feat(backend): brand KopiVision dan fallback env var baru"
```

---

### Task 2: Tipe, API, dan utilitas frontend baru

**Files:**
- Create: `frontend/src/tipe.ts`, `frontend/src/lib/faseCeri.ts`, `frontend/src/lib/gerakScroll.ts`, `frontend/src/lib/kotakDeteksi.ts`
- Modify: `frontend/src/api.ts`
- Create test: `frontend/src/api.test.ts`, `frontend/src/lib/faseCeri.test.ts`, `frontend/src/lib/gerakScroll.test.ts`, `frontend/src/lib/kotakDeteksi.test.ts`

**Interfaces:**
- Consumes: kontrak JSON backend yang tidak berubah.
- Produces:
  - `tipe.ts`: `Kotak`, `PenilaianKondisi`, `IndikatorWarna`, `HasilDeteksi`, `LaporanKualitas`, `StatusKemampuan`, `PenjelasanAI`, `ResponsPrediksi`, `InfoModel`. Semua nama properti JSON tetap memakai `snake_case` persis backend.
  - `api.ts`: `ambilInfoModel(signal?: AbortSignal): Promise<InfoModel>`, `deteksiGambar(file: Blob, signal?: AbortSignal): Promise<ResponsPrediksi>`, `mintaPenjelasanAI(prediksi: ResponsPrediksi, signal?: AbortSignal): Promise<PenjelasanAI>`.
  - `faseCeri.ts`: `ModeTampilan = "semua" | "panen"`, `IdFase`, `AksiPanen`, `InfoFase`, `FotoContoh`, `RingkasanPanen`, `FASE_CERI`, `FOTO_CONTOH`, `ambilInfoFase(className: string): InfoFase`, `ringkasPanen(deteksi: HasilDeteksi[]): RingkasanPanen` dengan field `total`, `petikSekarang`, `biarkan`, `buang`, `perKelas`, dan `saringDeteksi(deteksi: HasilDeteksi[], mode: ModeTampilan): HasilDeteksi[]`.
  - `KotakPersen` dengan field `left`, `top`, `width`, `height` (nama properti CSS dipertahankan) dan `kePersenKotak(kotak: Kotak): KotakPersen`.
  - `gerakScroll.ts`: `hitungGeserParalaks`, `hitungProgresBagian`, `hitungKataMenyala`, `hitungJalurHorizontal`, `hitungMiringKartu` dengan tanda tangan dan nilai sama seperti implementasi lama.

- [ ] **Step 1: Tulis tes gagal untuk kontrak baru**

```ts
// frontend/src/lib/kotakDeteksi.test.ts
import { describe, expect, it } from "vitest";
import { kePersenKotak } from "./kotakDeteksi";

describe("kePersenKotak", () => {
  it("presisi sama dengan implementasi lama", () => {
    expect(kePersenKotak({ x1: 0.125, y1: 0.25, x2: 0.625, y2: 0.75 })).toEqual({
      left: "12.5%", top: "25%", width: "50%", height: "50%",
    });
    expect(kePersenKotak({ x1: -0.1, y1: 0.2, x2: 1.2, y2: 0.9 })).toEqual({
      left: "0%", top: "20%", width: "100%", height: "70%",
    });
  });

  it("membulatkan sampai 0,01% dan menolak nilai tak hingga", () => {
    expect(kePersenKotak({ x1: 0.12345, y1: Number.NaN, x2: 0.5, y2: 0.5 }).left).toBe("12.35%");
    expect(kePersenKotak({ x1: 0.12345, y1: Number.NaN, x2: 0.5, y2: 0.5 }).top).toBe("0%");
  });
});
```

Tambahkan pula:
- `faseCeri.test.ts`: urutan `FASE_CERI` persis `["unripe","semi_ripe","ripe","overripe","diseased"]`; lima deteksi menghasilkan `petikSekarang=1`, `biarkan=2`, `buang=2`, `perKelas.ripe=1`; `saringDeteksi(..., "panen")` menyisakan `ripe`, `overripe`, `diseased`; `ambilInfoFase("semi-ripe").id === "semi_ripe"`; kelas asing jatuh ke label `"Tinjau Manual"`.
- `gerakScroll.test.ts`: `hitungGeserParalaks(200,0.25,false)===50`, `hitungGeserParalaks(450,0.4,true)===0`, `hitungProgresBagian(-800,2400,800,false)===0.5`, `hitungKataMenyala(0.5,20,false)===10`, `hitungJalurHorizontal(1,1200,800,false).translateX===-400`, `hitungMiringKartu(0,0,8,true).rotateDeg===0`.
- `api.test.ts`: stub `fetch` dengan `vi.fn()`, lalu pastikan `ambilInfoModel()` memanggil `/api/model-info`, `deteksiGambar()` mengirim `FormData` dengan field `file` dan nama `snapshot.jpg`, `mintaPenjelasanAI()` mengirim JSON `{ inspection_id }` ke `/api/explain`.

- [ ] **Step 2: Jalankan tes untuk memastikan gagal**

Run: `cmd /c npm --prefix frontend test -- src/lib src/api.test.ts`  
Expected: FAIL karena modul baru belum ada.

- [ ] **Step 3: Implementasi modul baru**

Buat `tipe.ts` dengan nama tipe di Interfaces dan properti JSON yang sama persis dengan `types.ts`. Di `faseCeri.ts`, salin isi `cherryPhases.ts` dengan penyesuaian nama: `CHERRY_SAMPLE_PHOTOS`->`FOTO_CONTOH`, `CHERRY_PHASES`->`FASE_CERI`, `getPhaseMeta`->`ambilInfoFase`, `summarizeHarvest`->`ringkasPanen`, `filterDetectionsByView`->`saringDeteksi`, `viewMode "all"`->`"semua"`, `"action"`->`"panen"`, `pickNow/leaveAlone/removeNow/byClass`->`petikSekarang/biarkan/buang/perKelas`, `labelEn`->`labelKode`, `actionKey`->`kunciAksi`, `actionLabel`->`labelAksi`, `imageUrl`->`urlGambar`, `imageAlt`->`altGambar`, `description`->`deskripsi`, `harvestNote`->`catatanPanen`, `colorHex`->`warna`. Nilai teks yang terlihat pengguna tetap sama kecuali `"Action View"` menjadi `"Mode Panen"`. Di `gerakScroll.ts`, gabungkan seluruh isi `scrollMotion.ts` dan `parallax.ts`, names: `computeParallaxOffset`->`hitungGeserParalaks`, `computeSectionProgress`->`hitungProgresBagian`, `computeManifestoLitCount`->`hitungKataMenyala`, `computeHorizontalTrack`->`hitungJalurHorizontal`, `computeCardTilt`->`hitungMiringKartu`. Jangan ekspor `clampProgress`. Di `kotakDeteksi.ts`, salin hanya logika `toPercentBox()` sebagai `kePersenKotak()`; jangan bawa `toCanvasBox`. Di `api.ts`, ubah hanya nama fungsi ekspor dan tipe impor; endpoint, method, header, dan field FormData tetap sama.

- [ ] **Step 4: Jalankan tes sampai lulus**

Run: `cmd /c npm --prefix frontend test`  
Expected: PASS, termasuk semua test lama yang masih memakai file lama.

- [ ] **Step 5: Commit selektif**

```powershell
git add frontend/src/tipe.ts frontend/src/api.ts frontend/src/api.test.ts frontend/src/lib/faseCeri.ts frontend/src/lib/faseCeri.test.ts frontend/src/lib/gerakScroll.ts frontend/src/lib/gerakScroll.test.ts frontend/src/lib/kotakDeteksi.ts frontend/src/lib/kotakDeteksi.test.ts
git commit -m "feat(frontend): tipe, api, dan utilitas KopiVision berbahasa Indonesia"
```

---

### Task 3: Komponen, CSS, paket, dan sampel frontend

**Files:**
- Rename via `git mv`: `Navbar.tsx`->`NavigasiAtas.tsx`, `HeroParallax.tsx`->`BagianHero.tsx`, `ScrollManifesto.tsx`->`BagianPrinsip.tsx`, `MaturitySpectrum.tsx`->`SpektrumFase.tsx`, `WorkflowStory.tsx`->`AlurKebun.tsx`, `InspectionStudio.tsx`->`StudioDeteksi.tsx`, `DetectionCanvas.tsx`->`KanvasDeteksi.tsx`, `FieldNotesFooter.tsx`->`CatatanKaki.tsx`
- Delete: `frontend/src/types.ts`, `frontend/src/lib/boxes.ts`, `frontend/src/lib/boxes.test.ts`, `frontend/src/lib/parallax.ts`, `frontend/src/lib/parallax.test.ts`, `frontend/src/lib/scrollMotion.ts`, `frontend/src/lib/scrollMotion.test.ts`, `frontend/src/lib/cherryPhases.ts`, `frontend/src/lib/cherryPhases.test.ts`, 6 file di `frontend/public/samples/`
- Modify: `frontend/src/App.tsx`, `frontend/src/styles.css`, `frontend/index.html`, `frontend/package.json`, `frontend/package-lock.json`
- Create test: `frontend/src/kopivision_copy.test.ts`

**Interfaces:**
- Consumes: semua modul Task 2 dan props komponen yang sudah ada.
- Produces: komponen `NavigasiAtas`, `BagianHero`, `BagianPrinsip`, `SpektrumFase`, `AlurKebun`, `StudioDeteksi`, `KanvasDeteksi`, `CatatanKaki`; selector CSS baru sesuai spec; paket `kopivision-id-frontend`.

- [ ] **Step 1: Tulis tes kontrak teks dan selector**

```ts
// frontend/src/kopivision_copy.test.ts
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sources = [
  "index.html",
  "src/App.tsx",
  "src/components/NavigasiAtas.tsx",
  "src/components/BagianHero.tsx",
  "src/components/BagianPrinsip.tsx",
  "src/components/SpektrumFase.tsx",
  "src/components/AlurKebun.tsx",
  "src/components/StudioDeteksi.tsx",
  "src/components/KanvasDeteksi.tsx",
  "src/components/CatatanKaki.tsx",
].map((path) => readFileSync(path, "utf-8")).join("\n");

const css = readFileSync("src/styles.css", "utf-8");

describe("identitas KopiVision", () => {
  it("memakai merek dan istilah baru", () => {
    expect(sources).toContain("KOPIVISION · ID");
    expect(sources).toContain("Mode Panen");
    expect(sources).not.toMatch(/Action View|CHERRYPICKER ·|CherryPicker Lab|fruitvision-id-frontend/);
  });

  it("tidak menyisakan selector lama", () => {
    expect(sources + css).not.toMatch(/roaster-app|apoc-btn|hero2|bf-layer|hs__track|perk__|\.bbox\b|fruit-upload/);
    expect(css).not.toMatch(/@keyframes pt-word|\.class-breakdown|--apoc-orange/);
    expect(css).toContain("--oranye-kopi");
    expect(css).toContain("@keyframes goyang-biji");
  });
});
```

- [ ] **Step 2: Jalankan tes untuk memastikan gagal**

Run: `cmd /c npm --prefix frontend test -- src/kopivision_copy.test.ts`  
Expected: FAIL karena file komponen baru belum ada.

- [ ] **Step 3: Pindahkan dan sesuaikan komponen**

`git mv` delapan komponen sesuai daftar, lalu ubah nama fungsi ekspor, import, dan pemakaian modul Task 2. `StudioDeteksi` wajib memakai `deteksiGambar`, `mintaPenjelasanAI`, `FOTO_CONTOH`, `saringDeteksi`, `ambilInfoFase`, dan `ringkasPanen`; `KanvasDeteksi` memakai `kePersenKotak`; `SpektrumFase` memakai `FASE_CERI`; komponen bergerak memakai `hitung*` dari `gerakScroll.ts`; ringkasan memakai field `petikSekarang`, `biarkan`, `buang`, dan `perKelas`. Ganti seluruh teks merek/UI berikut: `CHERRYPICKER · LAB` dan `CHERRYPICKER · ROASTER LAB` -> `KOPIVISION · ID`; fallback `CHERRYPICKER YOLOV8S` -> `KOPIVISION YOLOV8S`; `CherryPicker Lab — Deteksi Kematangan Ceri Kopi` -> `KopiVision ID — Deteksi Kematangan Ceri Kopi`; `Action View (Panen)`, `ACTION VIEW`, `Filter Action View`, `03 / ACTION VIEW`, `SEMUA & ACTION VIEW` -> bentuk `Mode Panen` yang sesuai konteks; `04 / STUDIO INSPEKSI CHERRYPICKER` -> `04 / STUDIO INSPEKSI KOPIVISION`. Pertahankan penyebutan model `YOLOv8s (CherryPicker)` di `CatatanKaki` karena itu fakta sumber bobot. Ganti `id="manifesto"` menjadi `id="prinsip"` dan tautan Navbar `href="#manifesto"` menjadi `href="#prinsip"`; anchor lain sudah `#spektrum`, `#alur`, `#studio`, `#catatan`. Di `StudioDeteksi`, beri `id="unggah-gambar"` dan `aria-label="Unggah gambar"` pada input file. Ganti `is-active` menjadi `aktif`. Di `App.tsx`, pakai `ambilInfoModel` dan delapan komponen baru dengan prop yang sama.

- [ ] **Step 4: Ubah `styles.css` tanpa mengubah deklarasi visual**

Ganti token dan nama berikut, biarkan nilai, urutan aturan, media query, dan blok `prefers-reduced-motion: reduce` apa adanya:
- Token: `--paper-cream`->`--krem-kertas`, `--paper-warm`->`--krem-hangat`, `--charcoal-deep`->`--hitam-arang`, `--charcoal-elevated`->`--hitam-panel`, `--charcoal-card`->`--hitam-kartu`, `--footer-black`->`--hitam-dasar`, `--apoc-orange`->`--oranye-kopi`, `--apoc-orange-bright`->`--oranye-cerah`, `--ink-dark`->`--teks-gelap`, `--ink-dark-muted`->`--teks-gelap-redup`, `--ink-cream`->`--teks-terang`, `--ink-cream-muted`->`--teks-terang-redup`, `--line-dark`->`--garis-gelap`, `--line-light`->`--garis-terang`, `--font-display`->`--huruf-judul`, `--font-sans`->`--huruf-isi`, `--font-mono`->`--huruf-kode`, `--ease-expo`->`--kurva-halus`.
- Keyframes: `ac-wiggle`->`goyang-biji`, `hm-bean-sweep`->`sapuan-biji`, `bean-sweep`->`apung-biji`, `hm-colUp`->`lajur-naik`, `hm-colDown`->`lajur-turun`, `sr-rise`->`muncul-naik`, `pdpInfoIn`->`panel-masuk`. Hapus `@keyframes pt-word` beserta bloknya karena tidak dipakai.
- Umum: `.roaster-app`->`.wadah-aplikasi`, `.apoc-btn`->`.tombol` (`--orange`->`--oranye`, `--cream`->`--krem`, `--dark-outline`->`--garis-gelap`, `--sm`->`--kecil`), `.apoc-lbl`->`.label-bagian` (`--dark`->`--gelap`), `.tear-divider`->`.pembatas-sobekan`.
- Navigasi: `.site-header`->`.kepala-situs`, `.top-ticker`->`.pita-status`, `.top-ticker__dot`->`.titik-status` (`--ready`->`--siap`, `--error`->`--galat`), `.lab-nav`->`.navigasi`, `__brand`->`__merek`, `__logo-img`->`__logo`, `__links`->`__tautan`.
- Hero: `.hero2`->`.hero`, `.bf-layer`->`.lapisan-biji`, `.bf-item`->`.biji-melayang` (`--sweep`->`--sapuan`, `--wiggle`->`--goyang`), `__grid`->`__kisi`, `__copy`->`__teks`, `__title`->`__judul`, `__line`->`__baris`, `__word`->`__kata` (`--d1..d3` tetap), `__accent`->`__sorot`, `__sub`->`__subjudul`, `__actions`->`__aksi`, `__stats`->`__statistik`, `__marquee-wrap`->`__galeri`, `__col`->`__lajur` (`--up`->`--naik`, `--down`->`--turun`), `__photo-card`->`__kartu-foto`, `__photo-cap`->`__keterangan-foto`.
- Prinsip: `.mani`->`.prinsip`, `__pin`->`__tahan`, `__eyebrow`->`__label`, `__text`->`__teks`, `.mani-word`->`.kata-prinsip` (`--accent`->`--sorot`, `.menyala` tetap), `__meter`->`__pengukur`, `__bar`->`__bilah`, `__bar-fill`->`__isi-bilah`.
- Spektrum: `.hs`->`.spektrum` (hapus modifier `apart`), `__pin`->`__tahan`, `__head`->`__kepala`, `__ttl`->`__judul`, `__hint`->`__petunjuk`, `__track`->`__jalur`; `.perk`->`.kartu-fase` (`--active`->`--aktif`, `__img`->`__gambar`, `__card`->`__isi`, `__top`->`__atas`, `__chip`->`__lencana`, `__num`->`__nomor`, `__title`->`__judul`, `__desc`->`__deskripsi`, `__note`->`__catatan`); `.phase-spotlight`->`.sorotan-fase` (`__box`->`__kotak`, `__meta`->`__info`, `__thumb`->`__foto-kecil`).
- Alur: `.workflow-story`->`.alur-kebun`, `__inner`->`__dalam`, `__head`->`__kepala`, `__grid`->`__kisi`; `.tl-card`->`.kartu-alur` (`__img`->`__gambar`, `__body`->`__isi`, `__step`->`__langkah`).
- Studio: `.studio-section`->`.studio`, `.studio-shell`->`.studio__wadah`, `.studio-header`->`.studio__kepala`, `.sample-strip`->`.daftar-contoh`, `.sample-chip`->`.tombol-contoh` (`--active`->`--aktif`), `.studio-toolbar`->`.bilah-alat`, `.segmented`->`.pilihan-grup`, `.is-active`->`.aktif`, `.dropzone`->`.area-unggah` (`--active`->`--aktif`, `__btn`->`__tombol`), `.camera-box`->`.kotak-kamera` (`__controls`->`__kontrol`), `.status-banner`->`.spanduk-status` (`--error`->`--galat`), `.studio-grid`->`.kisi-studio`, `.studio-panel`->`.panel-studio` (`--side`->`--samping`), `.panel-head`->`.kepala-panel`, `.mono-badge`->`.lencana-kode`, `.variant-toggle`->`.sakelar-gambar`, `.panel-foot-note`->`.catatan-panel`, `.canvas-empty`->`.kanvas-kosong`, `.detection-canvas`->`.kanvas-deteksi` (`__stage`->`__panggung`, `__overlay`->`__lapisan`), `.bbox`->`.kotak-deteksi` (`--selected`->`--dipilih`, `__tag`->`__label`), `.action-kpis`->`.ringkasan-panen`, `.action-kpi`->`.kartu-panen` (`--pick`->`--petik`, `--leave`->`--biarkan`, `--remove`->`--buang`), `.detection-detail`->`.detail-deteksi`, `.inspector-card__head`->`.kartu-objek__kepala`, `.action-pill`->`.pil-aksi`, `.inspector-card__body`->`.kartu-objek__isi`, `.inspector-crop`->`.potongan-objek`, `.inspector-meta`->`.meta-objek`, `.warning-line`->`.teks-peringatan`, `.hsv-bars`->`.batang-hsv` (`__track`->`__jalur`), `.detection-list`->`.daftar-deteksi` (`__item`->`__item`, `--selected`->`--dipilih`), `.detection-row__left`->`.baris-deteksi__kiri`, `.detection-row__right`->`.baris-deteksi__kanan`, `.dot`->`.titik-warna`, `.quality-strip`->`.strip-kualitas`, `.ai-explain-box`->`.kotak-penjelasan-ai`. Hapus seluruh blok `.class-breakdown*` dan komentar banner `====`.
- Kaki: `.site-footer`->`.kaki-situs`, `__inner`->`__dalam`, `__head`->`__kepala`, `__bottom`->`__bawah`, `.spec-grid`->`.kisi-spesifikasi`, `.spec-card`->`.kartu-spesifikasi`.

- [ ] **Step 5: Perbarui paket, hapus file lama dan sampel**

Di `frontend/package.json` dan kedua bagian `name` pada `frontend/package-lock.json`, ganti `fruitvision-id-frontend` menjadi `kopivision-id-frontend`. Hapus file lama yang tercantum di `Files` dan enam `.jpg` di `frontend/public/samples/`. Jalankan `cmd /c npm --prefix frontend install --package-lock-only` bila lockfile perlu diselaraskan.

- [ ] **Step 6: Verifikasi unit dan build**

Run: `cmd /c npm --prefix frontend test` lalu `cmd /c npm --prefix frontend run build`  
Expected: PASS semua test; `tsc --noEmit && vite build` sukses; tidak ada impor ke file lama.

- [ ] **Step 7: Commit selektif**

```powershell
git add -A frontend/src frontend/index.html frontend/package.json frontend/package-lock.json frontend/public/samples
git commit -m "refactor(frontend): komponen, css, dan identitas KopiVision ID"
```

Perintah `git add -A` di atas dibatasi hanya pada path frontend yang disebut; jangan perluas ke root repo.

---

### Task 4: Tes browser Playwright

**Files:**
- Modify: `frontend/tests/smoke.py`, `frontend/tests/visual_verify.py`

**Interfaces:**
- Consumes: selector baru Task 3 dan UI lima kelas dari backend live/mock.
- Produces: `frontend/tests/smoke.py` dengan default `--output test-results/kopivision-smoke.png` dan env `KOPIVISION_CHROMIUM` -> `FRUITVISION_CHROMIUM` -> path Chromium bawaan; `visual_verify.py` memakai port `5173` dan mock lima fase kopi.

- [ ] **Step 1: Tulis ulang `smoke.py`**

Pastikan: viewport `1280x850`, `page.goto` ke `--url` default `http://127.0.0.1:5173`, heading `h1` mengandung `"BACA KEMATANGAN"` dan `"CERI KOPI"`, input ber-`aria-label="Unggah gambar"` ada, tombol contoh `"Dompolan Campur"` ada. Klik tombol contoh itu, tunggu `.kotak-deteksi` pertama muncul, pastikan `count() >= 1`, pastikan tidak ada `.status-banner--galat`. Hitung `document.documentElement.scrollWidth - document.documentElement.clientWidth` dan harus `0`. Simpan screenshot penuh ke `--output`. Ulangi pemeriksaan overflow pada konteks `390x844` dengan `reduced_motion="reduce"`, scroll 400px, lalu pastikan transform inline `.biji-melayang` pertama masih `translate3d(0, 0px, 0)`. Tutup browser dan kembalikan `0`.

- [ ] **Step 2: Tulis ulang `visual_verify.py`**

Route `**/api/**` dengan `/api/model-info` mengembalikan `{"name":"cherrypicker_coffee.pt","mode":"custom","model_available":true,"classes":["ripe","semi_ripe","unripe","overripe","diseased"],...}` dan `/api/predict/image` mengembalikan lima deteksi kopi memakai key `ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased` dengan box berbeda. Untuk viewport `1280x850`, `768x1024`, `390x844`, buka `http://127.0.0.1:5173`, klik `"Dompolan Campur"`, asserted `.kotak-deteksi` berjumlah `5` pada mode `"semua"`, klik tombol `"Mode Panen"`, asserted jumlahnya `3`, dan overflow `0px`. Simpan `test-results/ui-verification/{01_desktop_1280,02_tablet_768,03_mobile_390}.png`. Pakai env `KOPIVISION_CHROMIUM` dengan fallback `FRUITVISION_CHROMIUM`.

- [ ] **Step 3: Jalankan tes dengan server lokal**

Jalankan backend dan frontend (`run_backend.cmd`, `run_frontend.cmd`), lalu:
Run: `.venv\Scripts\python.exe frontend/tests/smoke.py` dan `.venv\Scripts\python.exe frontend/tests/visual_verify.py`  
Expected: keduanya cetak sukses, screenshot terbentuk, semua overflow `0`, lima kotak menjadi tiga saat Mode Panen. Perbaiki selector bila gagal, lalu ulangi sampai lulus.

- [ ] **Step 4: Hentikan server uji dan commit**

Hentikan proses backend/frontend yang dibuka khusus pengujian.

```powershell
git add frontend/tests/smoke.py frontend/tests/visual_verify.py
git commit -m "test(playwright): verifikasi KopiVision di desktop, tablet, dan mobile"
```

---

### Task 5: Launcher, riset, dan dokumentasi

**Files:**
- Modify: `run_all.cmd`, `research/download_cherrypicker_model.py`, `research/harvest_fruit_crops.py`, `research/resolution_sweep.py`, `research/yoloworld_prompt_sweep.py`, `README.md`, `models/README.md`, `data/README.md`, `research/LOOP.md`, `docs/COLAB_EXPANDED_GUIDE.md`
- Create: `tests/test_kopivision_refactor.py`

**Interfaces:**
- Consumes: struktur repo yang sudah direfactor.
- Produces: tidak ada path keras `C:\Users\dragon\Downloads\FruitVision_ID` lagi di file yang disebut; dokumen memakai `KopiVision_ID`; kontrak teks Colab tetap ada.

- [ ] **Step 1: Tulis tes gagal**

```python
# tests/test_kopivision_refactor.py
from pathlib import Path

OLD_PATH = r"C:\Users\dragon\Downloads\FruitVision_ID"


def test_research_scripts_use_repo_root() -> None:
    for name in ("harvest_fruit_crops.py", "resolution_sweep.py", "yoloworld_prompt_sweep.py"):
        text = Path("research", name).read_text(encoding="utf-8")
        assert OLD_PATH not in text
        assert "parents[1]" in text


def test_docs_use_new_name_and_keep_colab_contract() -> None:
    assert Path("README.md").read_text(encoding="utf-8").startswith("# KopiVision ID")
    guide = Path("docs/COLAB_EXPANDED_GUIDE.md").read_text(encoding="utf-8")
    assert "KopiVision_ID" in guide
    for token in ("GPU T4", "tomato-pumpkin-lemon-expanded.zip", "best.pt", "800"):
        assert token in guide
    assert OLD_PATH not in guide
```

- [ ] **Step 2: Jalankan tes untuk memastikan gagal**

Run: `.venv\Scripts\python.exe -m pytest tests/test_kopivision_refactor.py -q`  
Expected: FAIL karena path/doc lama masih ada.

- [ ] **Step 3: Perbarui skrip**

Di `harvest_fruit_crops.py`, tambahkan `ROOT = Path(__file__).resolve().parents[1]` dekat `CLASS_NAMES` dan ganti tiga path keras berturut-turut dengan `ROOT / "data" / "processed" / "bangladesh"`, `ROOT / "data" / "advanced" / "source" / "crops" / "cls_tomato"`, dan `ROOT / "data" / "advanced" / "source" / "tomato_ripeness_crops.zip"`. Di `resolution_sweep.py` dan `yoloworld_prompt_sweep.py`, ganti `ROOT = Path(r"C:\Users\dragon\Downloads\FruitVision_ID")` menjadi `ROOT = Path(__file__).resolve().parents[1]`. Di `run_all.cmd`, judul jendela menjadi `KopiVision backend` dan `KopiVision frontend`. Di `research/download_cherrypicker_model.py`, User-Agent menjadi `KopiVisionID/1.0` dan deskripsi argparse menyebut `KopiVision ID`; nama file dan repo sumber `Didi1316/CherryPicker` tetap.

- [ ] **Step 4: Perbarui dokumen**

Ganti judul dan rujukan identitas menjadi `KopiVision ID` / `KopiVision_ID` di `README.md`, `models/README.md`, `data/README.md`, `research/LOOP.md`, dan `docs/COLAB_EXPANDED_GUIDE.md`. Di `README.md`, tabel env memakai `KOPIVISION_MODEL_PATH` dengan catatan fallback `FRUITVISION_MODEL_PATH`. Di `COLAB_EXPANDED_GUIDE.md`, ganti path lokal lama ke `C:\Users\dragon\Downloads\KopiVision_ID\...`, ganti nama bundel menjadi `kopivision_yolo11m_best_artifacts.zip`, dan judul bagian pemasangan menjadi `Memasang Model Baru ke Aplikasi KopiVision Lokal`. Pertahankan semua kata kunci yang diuji `tests/test_end_to_end_smoke.py`. Di `research/LOOP.md`, judul menjadi `# Loop otomatis KopiVision` tetapi baris modul tetap `research/fruitvision_loop.py`. Di `data/README.md`, prefix path contoh menjadi `KopiVision_ID/data/...`.

- [ ] **Step 5: Verifikasi dan commit**

Run: `.venv\Scripts\python.exe -m pytest tests/ -q` lalu `.venv\Scripts\python.exe -m pytest backend/tests/ -q`  
Expected: PASS semua.

```powershell
git add run_all.cmd research/download_cherrypicker_model.py research/harvest_fruit_crops.py research/resolution_sweep.py research/yoloworld_prompt_sweep.py README.md models/README.md data/README.md research/LOOP.md docs/COLAB_EXPANDED_GUIDE.md tests/test_kopivision_refactor.py docs/superpowers/specs/2026-11-30-kopivision-id-refactor-design.md docs/superpowers/plans/2026-11-30-kopivision-id-refactor.md
git commit -m "docs: selaraskan KopiVision_ID dan path repo dinamis"
```

---

### Task 6: Rename GitHub, push, pindah folder, dan verifikasi ulang

**Files:**
- Tidak ada perubahan source. Yang berubah: nama repo GitHub, `remote.origin.url`, folder kerja lokal, direktori sesi agent.

**Interfaces:**
- Consumes: semua commit Task 1-5 sudah berada di `main`.
- Produces: repo `Candra261105/KopiVision_ID`, remote `https://github.com/Candra261105/KopiVision_ID.git`, folder `C:\Users\dragon\Downloads\KopiVision_ID`, sesi agent berpindah ke folder itu.

- [ ] **Step 1: Preflight**

Run: `git status --short; git branch --show-current; git log --oneline -6`  
Expected: branch `main`, enam commit baru terlihat, tidak ada file ter-stage. File untracked yang boleh tersisa hanya `.playwright-mcp/`, `test_images_35_classes/`, dan tiga skrip `research/fetch_*35*.py` / `research/generate_35_classes_test_report.py`.

- [ ] **Step 2: Rename repo via GitHub REST API**

Ambil token dari `git credential fill` untuk `https://github.com` tanpa menulisnya ke file atau menampilkannya. Kirim `PATCH https://api.github.com/repos/Candra261105/FruitVision_ID` dengan header `Authorization: Bearer <token>` dan body `{"name":"KopiVision_ID"}`. Verifikasi `full_name == "Candra261105/KopiVision_ID"`.

- [ ] **Step 3: Perbarui remote dan push**

Run: `git remote set-url origin https://github.com/Candra261105/KopiVision_ID.git` lalu `git push origin main`  
Expected: push sukses. Verifikasi README remote mengandung `# KopiVision ID` melalui `https://raw.githubusercontent.com/Candra261105/KopiVision_ID/main/README.md`.

- [ ] **Step 4: Pindahkan folder lokal**

Pastikan tidak ada server uji yang memakai folder lama. Run: `Rename-Item -Path "C:\Users\dragon\Downloads\FruitVision_ID" -NewName "KopiVision_ID"`  
Expected: folder tujuan ada, folder lama tidak ada.

- [ ] **Step 5: Pindahkan sesi agent**

Gunakan `execute` dengan `tools.opencode.session_move({ directory: "C:\\Users\\dragon\\Downloads\\KopiVision_ID" })`.  
Expected: sesi aktif berpindah ke folder baru.

- [ ] **Step 6: Verifikasi akhir dari folder baru**

Run berurutan:
```powershell
.venv\Scripts\python.exe -m pytest backend/tests/ -q
.venv\Scripts\python.exe -m pytest tests/ -q
cmd /c npm --prefix frontend test
cmd /c npm --prefix frontend run build
git remote -v
git status --short
```
Expected: semua test/build PASS, remote menunjukkan `KopiVision_ID.git`, status hanya memuat untracked eksperimen lama yang sengaja dibiarkan.
