# KopiVision ID

**Website-based Arabica coffee bean ripeness detection system** combining `YOLO26n-seg` instance segmentation, adaptive grayscale-based image quality improvement, and color analysis in `RGB`, `HSV`, and `CIELAB` color spaces.

Local web application to read coffee bean ripeness from photos. All inference and classification logic follows the project notebook `coffee_fruit_ripeness.ipynb` with model weights `backend/model/yolo26n_seg_kopi.pt` (1 class `kopi`, `imgsz=640`, `conf=0.45`).

| Access | Description |
|---|---|
| [Online demo — Hugging Face Space](https://monikahung-kopivision-id.hf.space/) | Full frontend and backend demo; upload photo and try detection directly. |
| [Landing page — GitHub Pages](https://candra261105.github.io/KopiVision_ID/) | Static landing page and `/deteksi` page (no backend). |

![KopiVision ID main page](docs/images/beranda.png)

*KopiVision ID main page: hero "Know the bean... before picking." with a cluster of coffee beans photo and a call to start detection.*

## Main features

- **Per-fruit segmentation:** `YOLO26n-seg` separates coffee beans from background or other beans in one cluster, then draws one polygon per bean.
- **Automatic image repair:** user-selected 3x3 denoise (`Median`, `Gaussian`, or no denoise), grayscale diagnosis, then adaptive `Gamma`, `CLAHE`, and `Sharpen` correction only when image condition meets the threshold.
- **Five ripeness phase classification:** pixels inside each bean are analyzed in parallel on `RGB`, `HSV`, and `CIELAB` color spaces, and the three results can be compared.
- **Transparent results:** each bean displays model confidence level, pixel composition per phase, final category in three color spaces, physical condition notes, and further verification recommendation.
- **Physical condition check:** objects touching the frame edge, small size, or close to another bean are automatically flagged.
- **Two access paths:** run locally on laptop/PC (FastAPI + React/Vite) or online via Hugging Face Space (Gradio Client).
- **Responsive:** desktop and smartphone views, with photo upload or browser camera input.

## Website display

### Home page

| Ripeness phase | Coffee story |
|---|---|
| ![Ripeness phase section](docs/images/fase-kematangan.png) | ![Coffee story section](docs/images/cerita-kopi.png) |
| "Look at the bean. Read the phase." reading flow: bean contour, color in three spaces, then ripeness phase. | Editorial section "From flower to cherry." explaining Arabica coffee and the journey from bean to ripe fruit. |

### Detection and results page

| Upload photo and choose denoise | Per-fruit result |
|---|---|
| ![KopiVision ID detection workspace](docs/images/deteksi-unggah.png) | ![Per-fruit detection result](docs/images/hasil-deteksi.png) |
| `/deteksi` workspace: upload photo or open camera, then choose denoise method Median, Gaussian, or no denoise. | Fruit #4 panel: numbered polygon on photo, image view and color space choices, confidence, physical condition, and RGB/HSV/CIELAB decision comparison. |

| Phase distribution summary and object list |
|---|
| ![Phase distribution summary and object list](docs/images/hasil-ringkasan.png) |
| Summary of fruit count per ripeness phase in the selected color space, followed by a table of 13 objects with confidence, category, and physical condition. Table rows can be clicked to select a bean on the canvas. |

### Smartphone view

| Home page | Detection page | Detection result |
|---|---|---|
| <img src="docs/images/mobile-beranda.jpg" alt="Mobile home page view" width="230"> | <img src="docs/images/mobile-deteksi.jpg" alt="Mobile detection page view" width="230"> | <img src="docs/images/mobile-hasil.jpg" alt="Mobile detection result view" width="230"> |
| Same editorial nuance as desktop version. | Photo upload and denoise choice remain easily accessible. | Detection result displays polygonal image and fruit detail panel. |

## Five ripeness phases

| Class | Label on web | Main determination basis |
|---|---|---|
| `unripe` | Unripe | Dominant green ratio (`G > R`, `H` in green range) |
| `semi_ripe` | Semi Ripe | Green to yellow/orange transition (`H` 20–45) |
| `ripe` | Ripe | Dominant bright red (`R > G`, `R > B`, `a* > 15`) |
| `overripe` | Overripe | Dark red to blackish (`V` low, `L*` low) |
| `dry` | Dry / Defective | Low saturation and brightness (`S` low, `V` dark) |

## Page structure

- `/` is the editorial landing page with hero, manifesto, ripeness phases, detection showcase, coffee story, members, and footer sequence.
- `/deteksi` is the workspace for photo upload, opening camera, choosing denoise, viewing diagnosis, and checking results.
- Unknown routes are redirected to `/`.
- Browser Back/Forward navigation uses the History API. Links from workspace to landing section will scroll after the landing finishes rendering.
- Result overlay uses one polygon outline per object and fruit number in the center of the polygon. No bounding box or label covering the photo; the entire polygon area becomes a hit-area to select a bean.
- Panels on hero and showcase are static report previews only. Panels do not display confidence, accuracy, diagnosis, or user result percentages.

## System architecture

![KopiVision ID architecture and two delivery paths](docs/images/arsitektur.png)

*Frontend React + TypeScript automatically chooses backend path based on hostname: FastAPI when local or via `VITE_API_URL`, and Gradio Client when accessed on Hugging Face Space.*

1. User selects photo or takes picture via camera, chooses denoise method, then sends request.
2. **Local path (HTTP):** frontend sends `multipart/form-data` to `POST /api/deteksi-gambar` on FastAPI with 10 MB file limit.
3. **Hugging Face path:** frontend uses `@gradio/client` to call `/deteksi_kopi` endpoint on Space `monikahung/kopivision-id`.
4. Both paths use the same service, namely `LayananDeteksiKopi`: adaptive grayscale image repair, instance segmentation `YOLO26n-seg`, then color analysis per bean.
5. JSON response contains image quality diagnosis, three JPEG images (original, grayscale, repaired), and a complete object list with polygons and three color space results. Frontend renders it as an interactive canvas, diagnosis panel, and object table.

## Prerequisites

- Windows 10 or 11
- Python 3.11, `uv`, Node.js, and npm

Check versions in PowerShell:

```powershell
py --version
uv --version
node --version
cmd /c npm --version
```

## Running after clone

```powershell
uv venv .venv --python 3.11
uv pip install --python .venv\Scripts\python.exe -r backend\requirements.txt
cmd /c npm install --prefix frontend
run_all.cmd
```

Two Command Prompt windows will open for backend and frontend. Open `http://127.0.0.1:5173/` for landing or directly `http://127.0.0.1:5173/deteksi` for workspace.

| Service | Address |
|---|---|
| Frontend | http://127.0.0.1:5173 |
| API documentation | http://127.0.0.1:8000/docs |
| Health check | http://127.0.0.1:8000/kesehatan |
| Model info | http://127.0.0.1:8000/api/info-model |

## Running on Hugging Face Space

- File `app.py` in root is the Space entry point. Gradio serves the frontend build in `backend/static` full screen, while its function is exported as endpoint `/deteksi_kopi` called by frontend via `@gradio/client`.
- Active Space available at <https://monikahung-kopivision-id.hf.space/>.
- Frontend detects hostname `.hf.space` or `huggingface.co` and automatically uses the Gradio path, so users do not need to set `VITE_API_URL`.

## Static deployment to GitHub Pages

Workflow `.github/workflows/deploy-pages.yml` runs tests, builds `frontend/`, then publishes to GitHub Pages on every push to `main`.

- URL: https://candra261105.github.io/KopiVision_ID/
- Base build taken from repo name (`/KopiVision_ID/`). All media paths and routes use `import.meta.env.BASE_URL` via helper `src/aset.ts` and `src/rute.ts`.
- Route `/deteksi` uses a copy of `index.html` as `404.html` so deep links keep opening the app.
- GitHub Pages serves only the static frontend. FastAPI backend is not deployed, so photo upload and camera on the public site will fail until the backend is separated and directed. Landing, phases, and detection page views can still be opened.

Enable once at **Settings > Pages > Build and deployment > Source: GitHub Actions**.

## Image processing flow

![Main flow chart of coffee bean ripeness detection](docs/images/alur-deteksi.png)

*Main flow: choose denoise and input image, repair image quality adaptively, segment `YOLO26n-seg`, erode mask, analyze RGB/HSV/CIELAB, then display result.*

1. **Grayscale image repair:** Denoising 3x3 (`median`, `gaussian`, or `none`), brightness/contrast/sharpness diagnosis, then adaptive correction `Gamma` (`<95` or `>175`), `CLAHE` on channel `L*` (`<45`), and `Sharpen` (`<100`).
2. **Instance segmentation:** Model `YOLO26n-seg` detects polygon per fruit on `imgsz=640` and `conf=0.45`.
3. **Erosion and color analysis:** Each bean mask is eroded 1 pixel to reduce background edge disturbance, then average `RGB`, `HSV`, `CIELAB` is calculated, and physical check (touching edge, small object, nearby object).

### Adaptive image quality repair

![Image quality repair flow chart](docs/images/alur-perbaikan-citra.png)

*Image quality repair stages: denoise, grayscale diagnosis, then Gamma, CLAHE, and Sharpen corrections run separately according to threshold.*

- **Denoise:** `Median 3x3`, `Gaussian 3x3`, or no denoise.
- **Grayscale diagnosis after denoise:** average brightness (μ), contrast standard deviation (σ), and Laplacian variance as sharpness (T).
- **Gamma LUT:** active if μ < 95 or μ > 175, with γ value limited to 0.65–1.55.
- **CLAHE:** active if σ < 45 on channel `L*` CIELAB (`clipLimit=2.0`, grid 8x8).
- **Sharpen:** active if T < 100 with unsharp masking `1.3·I − 0.3·Gaussian(I)`.

### Color classification and phase decision

![Ripeness decision flow chart](docs/images/alur-keputusan.png)

For each bean, pixels inside the eroded mask are filtered from light reflection (glare), grouped into five categories in each color space, then the proportion of each category determines the final class with priority order:

1. `dry` ≥ 25% becomes **Dry / Defective**.
2. `unripe` ≥ 70% and `semi_ripe + ripe` < 25% becomes **Unripe**.
3. `semi_ripe + ripe` ≥ 25%, `ripe` < 45%, and `overripe` < 25% becomes **Semi Ripe**.
4. `ripe` ≥ 45% and `ripe` ≥ `overripe` becomes **Ripe**.
5. `overripe` ≥ 35% or `ripe + overripe` ≥ 50% becomes **Overripe**.
6. If none is met, the largest ratio among the four non-`dry` classes is chosen.

The same check is run separately for `RGB`, `HSV`, and `CIELAB`, so users can see whether the three color spaces agree or differ. Physical condition is flagged if the polygon touches the edge (≤ 4 pixels from image boundary), mask area < 1% of image area (small object), or 9x9 dilated mask intersects another bean (nearby). Beans with any of these signs, or with `dry` in any color space result, get status **Needs further user verification**; otherwise **Object clear, ready to process**.

## Model training results

Model `YOLO26n-seg` trained on public dataset [Coffee Fruit Maturity Computer Vision Model](https://universe.roboflow.com/ciencia-cafeto/coffee-fruit-maturity-befkg) consisting of 996 images: 797 train images (11,510 instances), 100 valid images (1,681 instances), and 99 test images (1,580 instances). Six original dataset classes are merged into one class `kopi` for segmentation, while ripeness determination is done afterward by the color analysis module. Training uses 200 epochs, `imgsz=640`, `batch=8`, AdamW (`lr0=0.001`), and `patience=40`.

| Data | Precision mask | Recall mask | mAP50 mask | mAP50-95 mask |
|---|---|---|---|---|
| Validation | 0.943 | 0.909 | 0.959 | 0.858 |
| Test | 0.932 | 0.915 | 0.956 | 0.859 |

On test data, the precision-recall curve reaches mAP50 0.956 with peak F1 0.92 at confidence threshold 0.626. Confusion matrix records 1,541 coffee beans correctly detected and 22 objects missed.

## Detection test results

Testing on the report uses one Arabica coffee bean cluster image from test data with `Median 3x3` filter.

| Test image | Original ripeness label (Roboflow) |
|---|---|
| ![Coffee bean cluster test image](docs/images/contoh-kopi.jpg) | ![Roboflow label on test image](docs/images/label-roboflow.png) |
| Test image contains 13 coffee beans close together. | Original dataset annotation: 5 unripe, 5 semi ripe, and 3 ripe. |

<img src="docs/images/hasil-uji-deteksi.png" alt="Detection test result image on KopiVision ID website" width="620">

*Detection result image on website: all 13 beans detected with confidence 78.3%–96.6%; display uses CIELAB color space with fruit #9 selected.*

- **Image diagnosis:** μ = 104.3; σ = 44.1; T = 87.0. Brightness is in normal range 95–175 so Gamma is not active. Contrast (σ < 45) and sharpness (T < 100) trigger `CLAHE` and `Sharpen` (status: *Repaired: Median Filter (3x3), CLAHE, Sharpen*).
- **Segmentation:** `YOLO26n-seg` detects 13 of 13 fruits (100% completeness against original annotation) with confidence 78.3%–96.6%.
- **Three color space classification:** per-fruit comparison result with original dataset label is summarized in the table below.

| Source / color space | Unripe | Semi Ripe | Ripe | Overripe | Dry / Defective |
|---|---|---|---|---|---|
| Original label (Roboflow) | 5 | 5 | 3 | 0 | 0 |
| RGB color space | 0 | 5 | 3 | 0 | 5 |
| HSV color space | 0 | 8 | 4 | 0 | 1 |
| CIELAB color space | 0 | 7 | 5 | 0 | 1 |

Main findings from the test:

- **Ripe fruits in shadow (#4 and #10):** RGB considers both `dry` because brightness and red channel drop below threshold; HSV and CIELAB still recognize both as `ripe` because they separate chromatic information from brightness.
- **Transition phase fruit (#8):** HSV correctly classifies `semi_ripe`, while RGB and CIELAB shift it to `ripe`.
- **Fruits labeled unripe (#6, #9, #12, #13):** all shift to `semi_ripe` on HSV and CIELAB (and on RGB for #6 and #9) because of green-to-yellow tone and CLAHE contrast increase; #12 and #13 become `dry` on RGB due to shadow.
- **Heavy occlusion (#11):** all three color spaces judge it `dry` due to uniform dark shadow, showing that color-based classification still requires even lighting on the fruit surface.

## Using the API directly

```powershell
curl.exe -X POST `
  -F "gambar=@C:\foto\kopi.jpg" `
  -F "metode_denoise=median" `
  http://127.0.0.1:8000/api/deteksi-gambar
```

JSON response has three top-level field groups:

- `diagnosis`: values `kecerahan`, `kontras`, `ketajaman`, and `status` per image repair.
- `citra_asli`, `citra_grayscale`, and `citra_perbaikan`: JPEG data URLs for frontend preview.
- `daftar_objek`: list of detected objects. Each item contains `id`, `objek`, `confidence_pct`, `hasil_deteksi`, `keterangan_objek`, `verifikasi_pengguna`, `ukuran_citra`, and `poligon`.
- `hasil_deteksi` is inside each item `daftar_objek`. Content includes spaces `RGB`, `HSV`, and `CIELAB`, with `persentase`, `kategori_akhir`, and `kelas_kode` on each space.

## Camera and media

The `Buka Kamera` button requests browser camera permission. If the camera is unavailable or permission is denied, KopiVision ID shows a message and opens the file selection fallback. Main landing and workspace photos are stored locally in `frontend/public/media/`, with source and license recorded in [`frontend/public/media/ATTRIBUTION.md`](frontend/public/media/ATTRIBUTION.md). Assets with unverified provenance are marked in the attribution file.

## Backend configuration

| Environment variable | Default | Function |
|---|---|---|
| `FRUITSCAN_MODEL_PATH` | `backend/model/yolo26n_seg_kopi.pt` | Alternative model `.pt` file path. Variable name kept for internal configuration compatibility. |
| `FRUITSCAN_CORS` | `http://127.0.0.1:5173,http://localhost:5173` | Comma-separated CORS origin list. Variable name kept for internal configuration compatibility. |

## Testing

```powershell
$env:PYTHONPATH="backend"; .venv\Scripts\python.exe -m pytest backend/tests -v
cmd /c npm --prefix frontend test
cmd /c npm --prefix frontend run build
```

## Common issues

| Symptom | Cause | Solution |
|---|---|---|
| `npm.ps1 cannot be loaded` in PowerShell | PowerShell execution policy blocks script | Run via `cmd /c npm ...` |
| Frontend fails to call API | Backend not running or port `8000` occupied | Run `run_backend.cmd` then check `http://127.0.0.1:8000/kesehatan` |
| Error `No module named 'app'` | `PYTHONPATH` or `--app-dir backend` not installed | Run `uvicorn app.utama:app --app-dir backend` |
| Camera denied or unavailable | Browser does not grant `getUserMedia` or camera permission denied | Use fallback message then select `Upload Foto` |
| Direct refresh `/deteksi` on development server | Static server needs fallback to `index.html` | Use `run_frontend.cmd` or Vite local `npm run dev` |

## Main directory structure

```text
app.py                        Hugging Face Space entry point (Gradio + /deteksi_kopi endpoint)
backend/
  app/
    utama.py                  FastAPI and CORS initialization
    main.py                   ASGI alias for app.utama
    konfigurasi.py            Configuration reading and model path
    rute/api.py               /kesehatan, /api/info-model, /api/deteksi-gambar endpoints
    layanan/
      perbaikan_citra.py      Denoising, grayscale diagnosis, Gamma, CLAHE, Sharpen pipeline
      analisis_warna.py       RGB/HSV/CIELAB calculation and 5-phase classification
      layanan_deteksi.py      YOLO26n-seg inference and polygon extraction
    skema/deteksi.py          Pydantic response schema
  model/yolo26n_seg_kopi.pt   YOLO26n-seg model weights
  static/                     Frontend build for local server and Hugging Face Space
  tests/                      Backend unit tests and API tests
frontend/
  src/animasi/                GSAP hooks with cleanup and reduced motion support
  src/komponen/               Landing, detection workspace, and polygon overlay components
  src/data/kontenKopivision.ts Static content, member list, and 5-phase description
  src/api.ts                  Detection API client (FastAPI local or Gradio Client HF Space)
  public/media/               Coffee bean sample photos and local assets
docs/images/                  README documentation images
DESIGN.md                     KopiVision ID visual system specification
PRODUCT.md                    KopiVision ID product context and principles document
```

## Development team

This documentation was prepared based on the **Project Report: Website-Based Arabica Coffee Bean Ripeness Detection System Using YOLO26-Seg and Color Detection on Images**, course Image Processing (PCT106), Negeri Polytechnic of Manufacturing Bangka Belitung, academic year 2026/2027.

| Name | NIM |
|---|---|
| Candra Prayoga | 1062309 |
| Giovani Siburian | 1062315 |
| Igus Wiyandi | 1062211 |
| Monika | 1062320 |

Related links:

- Dataset: [Coffee Fruit Maturity Computer Vision Model](https://universe.roboflow.com/ciencia-cafeto/coffee-fruit-maturity-befkg) (Roboflow)
- Model training and notebook: [Monikahung/coffee_fruit_ripeness](https://github.com/Monikahung/coffee_fruit_ripeness.git)
- Training results: [Google Drive](https://drive.google.com/drive/folders/1Q8U-Bjp3447-ojAFzmCtnfVHUbmc5sri?usp=drive_link)
- Repository: [Candra261105/KopiVision_ID](https://github.com/Candra261105/KopiVision_ID)
- Demo: [KopiVision ID on Hugging Face Space](https://monikahung-kopivision-id.hf.space/)
