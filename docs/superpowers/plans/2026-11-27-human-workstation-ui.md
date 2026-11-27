# Human-Centered Agricultural Workstation UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform FruitVision ID frontend from an AI-templated landing page into a human-designed, compact, high-utility agricultural inspection workstation inspired by industrial field tools (Leica Geosystems, Trimble Ag, Linear, PlantVillage).

**Architecture:** Refactor the top-level layout to eliminate decorative marketing banners and oversized headings; integrate a 48px precision header with a 35-commodity catalog modal; build industrial viewfinder reticles with ergonomic capture/upload controls and quick-test sample triggers; and redesign the styles using a botanical dark slate palette with crisp hairline borders, natural status colors, and zero generic AI slop.

**Tech Stack:** React 18, TypeScript, Vite, CSS custom properties (no heavy runtime styling overhead).

**Spec:** Grounded in human-designed precision inspection and field-instrument tools (anti-slop, compact viewport-fit, purposeful SVG iconography, sentence-case hierarchy).

## Global Constraints

- Must run completely offline without external CDN font/icon dependencies.
- Retain all existing backend API contracts (`/api/predict/image`, `/health`, `/api/model-info`, `/api/explain`).
- Ensure all existing unit tests in `frontend/src/lib/*.test.ts` continue to pass.
- Fit comfortably on standard 1080p and 768p laptop viewports without unnecessary vertical scrolling.
- Zero decorative purple/blue AI gradient slop, zero uppercase tracked-out eyebrow kickers.

## Review Focus

1. Viewport fit on laptop screens (1366x768 and 1920x1080) without hiding key action buttons.
2. Camera stream initialization and clean fallback to upload when camera is unavailable.
3. Canvas bounding box drawing alignment and object crop selection interactivity.
4. Quick test sample image trigger seamlessly feeding `/api/predict/image`.
5. 35-commodity modal accessibility (keyboard escape, focus management, clean categorization).

---

### Task 1: 35-Commodity Catalog Modal & Header Streamlining

**Files:**
- Create: `frontend/src/components/CommodityModal.tsx`
- Modify: `frontend/src/App.tsx`
- Test: `frontend/src/lib/capabilities.test.ts` (verify no regressions in frontend tests)

**Interfaces:**
- Produces: `CommodityModal({ isOpen: boolean, onClose: () => void, classes: string[] })`

- [ ] **Step 1: Create `CommodityModal.tsx`**
  Build an accessible modal component displaying all 35 commodities organized into categories (Buah-buahan, Sayuran & Polong, Umbi & Rempah) with search filter and Indonesian translations.

- [ ] **Step 2: Update `frontend/src/App.tsx`**
  - Replace 68px header and large `.intro` banner with a 48px precision topbar:
    - Left: Brand mark `FruitVision ID` with botanical node icon and version badge (`v1.0 · YOLO11m`).
    - Center/Right: Quick trigger button `[35 Komoditas]` showing the catalog modal.
    - Right: Status badge showing `Model Siap` / `Offline Lokal`.
  - Connect `CommodityModal` state.

- [ ] **Step 3: Run Vitest to ensure no syntax/runtime regressions**
  Run: `cd frontend && npm run test`
  Expected: All unit tests PASS.

- [ ] **Step 4: Commit**
  ```bash
  git add frontend/src/components/CommodityModal.tsx frontend/src/App.tsx
  git commit -m "feat(ui): add precision header and 35-commodity catalog modal"
  ```

---

### Task 2: Camera Panel Viewfinder & Quick-Sample Controls

**Files:**
- Modify: `frontend/src/components/CameraPanel.tsx`

**Interfaces:**
- Consumes: `CameraPanelProps { busy: boolean, onImage: (file: Blob) => void }`
- Produces: Enhanced industrial viewfinder with corner brackets (`┌ ┐ └ ┘`), shutter button, file upload button, and quick-sample fruit triggers.

- [ ] **Step 1: Add Industrial Viewfinder Reticle & Sample Presets to `CameraPanel.tsx`**
  - Add SVG corner brackets inside `.camera-frame` simulating precision field cameras.
  - Add a quick sample image bar offering test samples (e.g. Apel, Pisang, Tomat, Jeruk, Semangka) from `test_images_35_classes/` fetched directly via fetch and converted to Blob on click for instant testing.
  - Refine action buttons to use standard human tool iconography: camera shutter circle, upload tray arrow, and sample quick test icon.

- [ ] **Step 2: Verify in browser**
  Run: Check HTTP 200 response on frontend dev server and click sample triggers.

- [ ] **Step 3: Commit**
  ```bash
  git add frontend/src/components/CameraPanel.tsx
  git commit -m "feat(ui): enhance camera panel with industrial viewfinder and sample triggers"
  ```

---

### Task 3: Inspection Results & Diagnostic Panel Redesign

**Files:**
- Modify: `frontend/src/components/ResultPanel.tsx`

**Interfaces:**
- Consumes: `ResultPanelProps`
- Produces: Precision inspection results with side-by-side or tabbed view, clear detection cards with certainty percentages, and clean diagnostic metrics.

- [ ] **Step 1: Refactor `ResultPanel.tsx`**
  - Eliminate uppercase kickers (`Pembacaan`, `Ruang Pengamatan`).
  - Use clear sentence case headings (`Hasil Inspeksi`, `Deteksi Komoditas`).
  - Streamline the tabs into precision segmented buttons (`Deteksi & BBox`, `Kualitas Citra`, `Rekomendasi Lapangan`).
  - Format metrics with clear units and tabular numerals.

- [ ] **Step 2: Commit**
  ```bash
  git add frontend/src/components/ResultPanel.tsx
  git commit -m "feat(ui): streamline inspection result panel with human diagnostic hierarchy"
  ```

---

### Task 4: Complete CSS Overhaul (Precision Fieldwork Style, Anti-AI Slop)

**Files:**
- Modify: `frontend/src/styles.css`

**Interfaces:**
- Defines design tokens, layout grids, viewfinder reticles, modal overlay, and responsive rules.

- [ ] **Step 1: Replace `frontend/src/styles.css` with Precision Design System**
  - Palette: Deep botanical slate (`#0d1412`, `#131e1b`, `#1a2925`), hairline borders (`#223832`, `#2d4b43`), natural crop green (`#22c55e`), harvest amber (`#eab308`), and soft neutral text (`#f1f5f3`, `#9cb3a8`).
  - Viewfinder corner reticles: Clean CSS/SVG positioning.
  - Modal styles: Compact, centered dialog with backdrop blur and smooth keyboard navigation.
  - Tabular layout: Fit full workspace within 100vh on desktop screens.
  - Remove all AI slop: No gradient texts, no tracked-out uppercase eyebrows, no glowing neon shadows.

- [ ] **Step 2: Run build and tests**
  Run: `cd frontend && npm run build && npm run test`
  Expected: Clean build with exit code 0, all tests pass.

- [ ] **Step 3: Commit**
  ```bash
  git add frontend/src/styles.css
  git commit -m "style(ui): apply human-designed precision agritech workstation design system"
  ```
