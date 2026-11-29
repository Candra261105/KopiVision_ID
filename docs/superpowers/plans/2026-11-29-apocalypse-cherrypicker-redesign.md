# Apocalypse-Inspired CherryPicker Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the `FruitVision_ID` frontend to match `https://apocalypsecoffee.com` across layout rhythm, typography, tactile controls, CSS keyframes, JS scroll engines, and local real coffee photography/cutout assets while preserving full `CherryPicker YOLOv8s` inspection capabilities.

**Architecture:** The app keeps its FastAPI integration (`src/api.ts`) and accurate `DetectionCanvas` (`toPercentBox()`) while replacing all code-drawn botanical SVGs/CSS orbs with local CC/CC0 coffee photographs and alpha-transparent cutout PNG/WebP beans under `frontend/public/media/`. Scroll-driven behavior (`scrollManifesto`, sticky `horizontalTrack`, card tilt/Y-drift) lives as pure tested helpers in `src/lib/scrollMotion.ts` consumed by `HeroParallax`, `ScrollManifesto`, `MaturitySpectrum`, and `WorkflowStory`.

**Tech Stack:** React 19, TypeScript, Vite 8, Vitest 5, CSS keyframes + custom properties, Python Pillow (one-time asset processing/cutout extraction), Playwright (live visual & motion verification).

**Spec:** `docs/superpowers/specs/2026-11-29-apocalypse-cherrypicker-redesign.md`

## Global Constraints
- All UI copy, labels, and tooltips must be concise Indonesian and honestly reflect `CherryPicker YOLOv8s` limits (`ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`, `91,2% mAP@0.5`, cherry-on-branch only).
- Zero code-drawn illustrations (`<svg>` coffee branches/cherries or `.specimen-orb` CSS spheres) — only real coffee photography and local transparent bean/cherry PNG/WebP cutouts under `frontend/public/media/`, with `ATTRIBUTION.md` documenting CC/CC0 sources (no `upload.wikimedia.org` hotlinks).
- Preserve `toPercentBox()` bounding-box alignment inside `.detection-canvas__stage`.
- Honor `prefers-reduced-motion: reduce` (disable sweeps, wiggles, marquee loops, and horizontal sticky scroll transforms) and keep `0px` horizontal overflow on desktop (`1280×800`) and mobile (`390×844`).
- Use `cmd /c npm --prefix frontend ...` on Windows because `npm.ps1` is blocked.

## Review Focus
1. **Zero horizontal scroll or negative bounds on narrow viewports or short track containers** — `computeHorizontalTrack()` must clamp progress `[0, 1]` and never return positive `translateX` when track width <= viewport width; pinned by unit test in `src/lib/scrollMotion.test.ts`.
2. **Reduced motion suppresses all dynamic scroll transforms and CSS loops** — `computeManifestoProgress()`, `computeHorizontalTrack()`, and `computeTiltTransform()` must return neutral values (`progress: 1`, `translateX: 0`, `rotateDeg: 0`, `offsetY: 0`) when `reducedMotion=true`; pinned by unit tests in `src/lib/scrollMotion.test.ts`.
3. **Scroll math handles zero-height or unmounted DOM sections without `NaN`/`Infinity`** — `computeSectionProgress()` must safely return `0` when `scrollRange <= 0` or inputs are non-finite; pinned by unit test in `src/lib/scrollMotion.test.ts`.
4. **All local media assets exist and load cleanly (`naturalWidth > 0`) without 404 or broken paths** — verified via static file check + Playwright `complete && naturalWidth > 0` assertion across every `<img>` in the rendered DOM.
5. **Sample photo one-click test in `InspectionStudio` cancels stale requests and handles offline errors cleanly** — fetching `/media/samples/...` converts to `Blob` and passes through `runInspection(blob)` with existing `AbortController` handling; pinned by unit test or `InspectionStudio` wiring + live Playwright prediction test.

---

### Task 1: Curate & Prepare Real Local Coffee Media Assets

**Files:**
- Create: `frontend/public/media/beans/bean-1.webp` ... `bean-6.webp` (alpha-transparent coffee bean/cherry cutouts)
- Create: `frontend/public/media/hero/hero-1.jpg` ... `hero-8.jpg`
- Create: `frontend/public/media/phases/unripe.jpg`, `semi_ripe.jpg`, `ripe.jpg`, `overripe.jpg`, `diseased.jpg`, `action-view.jpg`
- Create: `frontend/public/media/story/step-1.jpg` ... `step-4.jpg`
- Create: `frontend/public/media/samples/sample-mixed.jpg`, `sample-ripe.jpg`, `sample-unripe.jpg`, `sample-overripe.jpg`
- Create: `frontend/public/media/ATTRIBUTION.md`

**Interfaces:**
- Produces: Static local URLs under `/media/beans/*`, `/media/hero/*`, `/media/phases/*`, `/media/story/*`, `/media/samples/*` referenced by `src/lib/cherryPhases.ts`, `HeroParallax.tsx`, `WorkflowStory.tsx`, and `InspectionStudio.tsx`.

- [ ] **Step 1: Search Openverse for additional CC/CC0 coffee cherry, roasting, harvest, and clean isolated coffee bean images**

Query `https://api.openverse.org/v1/images/` (excluding `upload.wikimedia.org`) for coffee harvest/plantation/diseased-or-dry cherry photos and isolated white-background coffee beans suitable for transparent PNG/WebP cutout.

- [ ] **Step 2: Populate `frontend/public/media/` folders with optimized local assets and generate alpha-transparent bean/cherry cutouts**

Copy/resize verified local photos from `C:\Users\dragon\Downloads\coffee_test_images\` into `samples/` and `phases/`, save downloaded CC/CC0 photos into `hero/`, `phases/`, and `story/` (web-optimized max 1200px wide), and run a short Python Pillow script to extract 6 crisp transparent `bean-*.webp` cutouts (removing uniform light backgrounds with feathered alpha edges, visually inspected via `read`).

- [ ] **Step 3: Document every source URL and CC/CC0 license in `frontend/public/media/ATTRIBUTION.md`**

Include filename, category, creator/source, and license for every image.

- [ ] **Step 4: Verify all asset files exist and visually inspect cutouts**

Run: `Get-ChildItem -Recurse frontend\public\media -File | Measure-Object` and `read` representative cutouts/phase photos to confirm crisp transparency and genuine coffee cherry subjects.

- [ ] **Step 5: Commit media assets**

```bash
git add frontend/public/media
git commit -m "assets(frontend): add verified CC/CC0 coffee cherry photos and transparent bean cutouts"
```

---

### Task 2: Pure Scroll Motion Engine (`src/lib/scrollMotion.ts`)

**Files:**
- Create: `frontend/src/lib/scrollMotion.ts`
- Create: `frontend/src/lib/scrollMotion.test.ts`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `computeSectionProgress(rectTop: number, sectionHeight: number, viewportHeight: number, reducedMotion: boolean): number`
  - `computeManifestoLitCount(progress: number, totalWords: number, reducedMotion: boolean): number`
  - `computeHorizontalTrack(progress: number, trackWidth: number, viewportWidth: number, reducedMotion: boolean): { translateX: number; progress: number }`
  - `computeCardTilt(index: number, progress: number, baseAngleDeg: number, reducedMotion: boolean): { offsetY: number; rotateDeg: number }`

- [ ] **Step 1: Write failing unit tests in `frontend/src/lib/scrollMotion.test.ts`**

Test cases covering:
1. `computeSectionProgress` maps top/middle/end sticky travel to `0..1` and guards `sectionHeight <= viewportHeight` or `NaN` returning `0`.
2. `computeManifestoLitCount` scales word index monotonically `0..totalWords`, and returns `totalWords` when `reducedMotion=true`.
3. `computeHorizontalTrack` translates from `0` to `-(trackWidth - viewportWidth)`, never goes positive when `trackWidth <= viewportWidth`, and returns `{ translateX: 0, progress: 0 }` when `reducedMotion=true`.
4. `computeCardTilt` produces alternating/sweeping rotation and Y-drift when `reducedMotion=false`, and `{ offsetY: 0, rotateDeg: 0 }` when `reducedMotion=true`.

- [ ] **Step 2: Run Vitest to confirm RED**

Run: `cmd /c npm --prefix frontend test -- src/lib/scrollMotion.test.ts`
Expected: FAIL (`scrollMotion` module missing).

- [ ] **Step 3: Implement `frontend/src/lib/scrollMotion.ts`**

Implement the 4 pure exported functions cleanly with finite-number clamping.

- [ ] **Step 4: Run Vitest to confirm GREEN**

Run: `cmd /c npm --prefix frontend test`
Expected: PASS across all test suites.

- [ ] **Step 5: Commit `scrollMotion` engine**

```bash
git add frontend/src/lib/scrollMotion.ts frontend/src/lib/scrollMotion.test.ts
git commit -m "feat(frontend): add pure scroll-lit and horizontal track motion helpers"
```

---

### Task 3: Update `cherryPhases.ts`, `index.html`, and Core Visual Tokens (`styles.css`)

**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/src/lib/cherryPhases.ts`
- Modify: `frontend/src/lib/cherryPhases.test.ts`
- Modify: `frontend/src/styles.css`

**Interfaces:**
- Consumes: `/media/phases/*.jpg` from Task 1, `CherryPhaseMeta` type in `src/lib/cherryPhases.ts`.
- Produces: `CherryPhaseMeta` updated with `imageUrl: string` and `imageAlt: string` (plus `CHERRY_SAMPLE_PHOTOS` list for Studio quick-load), `Bebas Neue` + `DM Sans` + `DM Mono` fonts loaded in `index.html`, and `apocalypsecoffee.com` CSS tokens, tactile offset-shadow buttons, `tear` organic section dividers, and keyframe definitions (`hm-bean-sweep`, `bean-sweep`, `ac-wiggle`, `hm-colUp`, `hm-colDown`, `sr-rise`, `pt-word`, `pdpInfoIn`) in `src/styles.css`.

- [ ] **Step 1: Add failing test assertion for `imageUrl` and `CHERRY_SAMPLE_PHOTOS` in `frontend/src/lib/cherryPhases.test.ts`**

Assert every phase in `CHERRY_PHASES` defines a local `/media/phases/` `imageUrl` and `imageAlt`, and `CHERRY_SAMPLE_PHOTOS` exports at least 4 `/media/samples/` entries with Indonesian labels.

- [ ] **Step 2: Run Vitest to confirm RED**

Run: `cmd /c npm --prefix frontend test -- src/lib/cherryPhases.test.ts`
Expected: FAIL (`imageUrl` / `CHERRY_SAMPLE_PHOTOS` undefined).

- [ ] **Step 3: Update `frontend/src/lib/cherryPhases.ts`, `frontend/index.html`, and `frontend/src/styles.css`**

- Update `cherryPhases.ts` with real `imageUrl` & `imageAlt` per phase plus `CHERRY_SAMPLE_PHOTOS`.
- Update `frontend/index.html` to load Google Fonts `Bebas Neue`, `DM Sans`, and `DM Mono`, and set `<meta name="theme-color" content="#F0EDE8" />`.
- Rebuild `frontend/src/styles.css` with exact `apocalypsecoffee.com` tokens (`#F0EDE8`, `#0D0D0D`, `#141414`, `#080808`, `#E06D2D`, `#141210`), tactile buttons (`box-shadow: 4px 4px 0 #141210`), keyframes (`hm-bean-sweep`, `bean-sweep`, `ac-wiggle`, `hm-colUp`, `hm-colDown`, `sr-rise`, `pt-word`, `pdpInfoIn`), manifesto word transition, horizontal scroll `.hs.apart` & `.hs.story` styles, responsive mobile layout (`<= 768px`), and `@media (prefers-reduced-motion: reduce)` overrides.

- [ ] **Step 4: Run Vitest & build**

Run: `cmd /c "npm --prefix frontend test && npm --prefix frontend run build"`
Expected: PASS.

- [ ] **Step 5: Commit tokens, phase metadata, and keyframes**

```bash
git add frontend/index.html frontend/src/lib/cherryPhases.ts frontend/src/lib/cherryPhases.test.ts frontend/src/styles.css
git commit -m "style(frontend): adopt Apocalypse Coffee palette, typography, keyframes, and real phase photo paths"
```

---

### Task 4: Rebuild Header (`Navbar.tsx`) & Hero (`HeroParallax.tsx`) with Floating Bean Cutouts & Dual Photo Marquee

**Files:**
- Modify: `frontend/src/components/Navbar.tsx`
- Modify: `frontend/src/components/HeroParallax.tsx`

**Interfaces:**
- Consumes: `computeParallaxOffset` from `src/lib/parallax.ts`, local `/media/beans/*.webp` and `/media/hero/*.jpg` from Task 1, `ModelInfo` from `src/types.ts`.
- Produces: Announcement bar + sticky warm-cream header (`Navbar.tsx`), and full `HeroParallax` matching `apocalypsecoffee.com` `.hero2` (left condensed `sr-rise` title + tactile CTA buttons + model metrics; right dual vertical infinite photo columns `hm-colUp` / `hm-colDown`; floating transparent coffee bean/cherry `<img>` elements animated by `hm-bean-sweep` + `ac-wiggle`).

- [ ] **Step 1: Update `frontend/src/components/Navbar.tsx`**

Include the slim `#0D0D0D` announcement bar with live model telemetry (`CHERRYPICKER YOLOV8S · 5 FASE CERI · mAP@0.5 91.2% · STATUS`) above the warm-cream `#F0EDE8` navbar with real cherry stem badge image, section links (`#manifesto`, `#spektrum`, `#alur`, `#studio`), and orange CTA button `"Uji Foto"`.

- [ ] **Step 2: Rewrite `frontend/src/components/HeroParallax.tsx`**

Remove the inline `<svg>` botanical block completely; render:
- Floating transparent `/media/beans/bean-1.webp` ... `bean-6.webp` layer using CSS variables (`--bw`, `--br`, `left`, `top`) and keyframes (`hm-bean-sweep` + `ac-wiggle`) plus subtle scroll parallax (`computeParallaxOffset`).
- Left hero copy column with `pt-word` / `sr-rise` animated headline, subtitle, tactile primary button (`#studio`) + secondary link (`#spektrum`), and compact telemetry strip.
- Right dual-column continuous vertical photo showcase (`hm-colUp` and `hm-colDown`, duplicated children for seamless loop) using real `/media/hero/hero-1.jpg` ... `hero-8.jpg`.

- [ ] **Step 3: Run typecheck, unit tests, and build**

Run: `cmd /c "npm --prefix frontend test && npm --prefix frontend run build"`
Expected: PASS with zero TypeScript errors.

- [ ] **Step 4: Commit Navbar and HeroParallax**

```bash
git add frontend/src/components/Navbar.tsx frontend/src/components/HeroParallax.tsx
git commit -m "feat(frontend): rebuild hero with floating transparent beans and dual scrolling coffee photo columns"
```

---

### Task 5: Scroll-Lit Manifesto (`ScrollManifesto.tsx`), Horizontal-Scroll 5 Phases (`MaturitySpectrum.tsx`), & Story Strip (`WorkflowStory.tsx`)

**Files:**
- Create: `frontend/src/components/ScrollManifesto.tsx`
- Create: `frontend/src/components/WorkflowStory.tsx`
- Modify: `frontend/src/components/MaturitySpectrum.tsx`
- Modify: `frontend/src/App.tsx`

**Interfaces:**
- Consumes: `computeSectionProgress`, `computeManifestoLitCount`, `computeHorizontalTrack`, `computeCardTilt` from `src/lib/scrollMotion.ts`; `CHERRY_PHASES` from `src/lib/cherryPhases.ts`; `reducedMotion` prop from `App.tsx`.
- Produces:
  - `ScrollManifesto({ reducedMotion })`: `#0D0D0D` section illuminating Indonesian manifesto words sequentially with scroll progress (highlighting key terms in `#E06D2D`).
  - `MaturitySpectrum({ reducedMotion })`: `#E06D2D` `.hs.apart` section with top `tear` divider, sticky `.hs__pin` horizontal track driven by vertical scroll (`translate3d` + per-card `rotate`/`translateY`), 6 real-photo `.perk` cards (`5` phases + `Action View`), and an interactive detail drawer animated with `pdpInfoIn` when a card is clicked.
  - `WorkflowStory({ reducedMotion })`: `#141414` section with tilted photo + card pairs (`/media/story/step-1.jpg` ... `step-4.jpg`) showing field workflow & model honesty.
  - Updated `App.tsx` wiring `Navbar` -> `HeroParallax` -> `ScrollManifesto` -> `MaturitySpectrum` -> `WorkflowStory` -> `InspectionStudio` -> `FieldNotesFooter`.

- [ ] **Step 1: Create `frontend/src/components/ScrollManifesto.tsx`**

Render each word as `<span className={lit ? "mani-word is-lit" : "mani-word"} ...>` driven by scroll listener (`requestAnimationFrame`) + `computeSectionProgress` + `computeManifestoLitCount`.

- [ ] **Step 2: Rewrite `frontend/src/components/MaturitySpectrum.tsx`**

Replace `.specimen-orb` CSS gradient sphere completely with the `#E06D2D` `.hs.apart` horizontal-scroll layout, top organic `tear` edge, 6 `.perk` cards featuring real phase photographs (`phase.imageUrl`), dynamic scroll-driven `translate3d` + `computeCardTilt`, and clickable active phase detail banner (`pdpInfoIn` keyframe on change).

- [ ] **Step 3: Create `frontend/src/components/WorkflowStory.tsx` and wire `frontend/src/App.tsx`**

Build the 4-step tilted editorial photo-card strip (`/media/story/step-1.jpg` ... `step-4.jpg`) and integrate all sections into `App.tsx`.

- [ ] **Step 4: Run tests and production build**

Run: `cmd /c "npm --prefix frontend test && npm --prefix frontend run build"`
Expected: PASS.

- [ ] **Step 5: Commit scroll sections**

```bash
git add frontend/src/components/ScrollManifesto.tsx frontend/src/components/MaturitySpectrum.tsx frontend/src/components/WorkflowStory.tsx frontend/src/App.tsx
git commit -m "feat(frontend): add scroll-lit manifesto, orange horizontal-scroll phases, and workflow photo strip"
```

---

### Task 6: Enhance `InspectionStudio.tsx` with Sample Quick-Load & Align `FieldNotesFooter.tsx`

**Files:**
- Modify: `frontend/src/components/InspectionStudio.tsx`
- Modify: `frontend/src/components/FieldNotesFooter.tsx`

**Interfaces:**
- Consumes: `CHERRY_SAMPLE_PHOTOS` from `src/lib/cherryPhases.ts`, `DetectionCanvas` (`toPercentBox` untouched), `predictImage` & `explainPrediction` from `src/api.ts`.
- Produces: One-click **"Coba Foto Contoh"** buttons inside `InspectionStudio.tsx` (fetching local `/media/samples/*.jpg` into `Blob` and invoking `runInspection`) styled in `#0D0D0D` + `#E06D2D` tactile buttons, plus `#080808` `FieldNotesFooter` with top organic `tear` edge and updated footer label (`CHERRYPICKER · ROASTER LAB`).

- [ ] **Step 1: Update `frontend/src/components/InspectionStudio.tsx`**

Add `loadSample(sampleUrl: string)` handler with loading/error handling that fetches `/media/samples/...` as a `Blob` and calls `runInspection(blob)` using the existing `AbortController` lifecycle, and render a compact **"Coba Foto Contoh"** bar in the upload panel. Keep `DetectionCanvas` props and `toPercentBox()` intact.

- [ ] **Step 2: Update `frontend/src/components/FieldNotesFooter.tsx`**

Add the organic top `tear` divider into `#080808` footer and harmonize typography/tokens (`DM Mono`, `Bebas Neue`, `#E06D2D` accents).

- [ ] **Step 3: Run all frontend + backend tests and build**

Run:
- `cmd /c "npm --prefix frontend test && npm --prefix frontend run build"`
- `$env:PYTHONPATH="."; uv run pytest backend/tests/ -v`
Expected: Frontend tests & build PASS; all `154` backend tests PASS.

- [ ] **Step 4: Commit Studio & Footer updates**

```bash
git add frontend/src/components/InspectionStudio.tsx frontend/src/components/FieldNotesFooter.tsx
git commit -m "feat(frontend): add one-click sample photo tester and Apocalypse-styled footer"
```

---

### Task 7: Live Browser Verification (Playwright Desktop & Mobile) & Cleanup

**Files:**
- Test only (screenshots inspected in `C:\Users\dragon\AppData\Local\Temp\antigravity\` and deleted after review; no uncommitted temp artifacts left).

- [ ] **Step 1: Start temporary backend (`8000`) and frontend (`5173`) dev servers**

Verify both ports listen and `/api/model-info` returns `200 OK`.

- [ ] **Step 2: Run Playwright inspection on desktop (`1280×800`) and mobile (`390×844`)**

Assert programmatically and visually:
1. Hero screenshot (`apoc_new_hero.png`): floating transparent bean cutouts + dual photo columns + warm-cream `#F0EDE8` + orange `#E06D2D` tactile CTA render cleanly.
2. Manifesto screenshot (`apoc_new_mani.png`): scrolling midway illuminates words progressively from dim to bright.
3. Horizontal Scroll screenshot (`apoc_new_apart.png`): scrolling through `.hs.apart` changes `.hs__track` `translate3d` horizontally and shows real phase photos on tilted cards.
4. All `<img>` tags on page have `complete === true && naturalWidth > 0`.
5. `document.documentElement.scrollWidth <= window.innerWidth` on both `1280×800` and `390×844` (`0px` overflow).
6. Clicking a **"Coba Foto Contoh"** button in `#studio` triggers `/api/predict/image`, renders bounding boxes tightly over `.detection-canvas__stage img` (`outsideCount === 0`), and switches to **Action View** cleanly (`apoc_new_studio.png`).

- [ ] **Step 3: Fix any visual/layout defect discovered in screenshots (if any) and re-verify**

- [ ] **Step 4: Stop temporary servers (`8000` & `5173`) and remove temporary screenshots**

Confirm `LISTENING_COUNT=0` before reporting completion.

---

## Self-Review
- **Spec coverage**: Every section in `2026-11-29-apocalypse-cherrypicker-redesign.md` maps directly to Tasks 1–7 (Assets -> `scrollMotion.ts` -> tokens/keyframes -> Navbar/Hero -> Manifesto/Horizontal Phases/Story -> Studio/Footer -> Live Playwright verification).
- **Type & signature consistency**: `computeSectionProgress`, `computeManifestoLitCount`, `computeHorizontalTrack`, `computeCardTilt` defined in Task 2 match Task 5 consumers; `CHERRY_SAMPLE_PHOTOS` & `CherryPhaseMeta.imageUrl` defined in Task 3 match Tasks 5–6.
- **Review Focus coverage**: All 5 failure modes are explicitly covered by unit tests in Task 2 and asset/live tests in Tasks 3 & 7.
