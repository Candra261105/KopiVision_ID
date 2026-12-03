# KopiVision Reference Structure Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah landing KopiVision ID agar mengikuti struktur editorial, parallax, dan ritme visual referensi Apocalypse Coffee secara dekat, dengan identitas KopiVision sendiri dan halaman `/deteksi` tetap terpisah.

**Architecture:** Landing disusun dari komponen editorial yang terpisah: announcement bar, header tipis, hero split dengan media kopi lokal, panel preview statis, manifesto, showcase deteksi, dan proses horizontal. GSAP/ScrollTrigger mengatur entrance dan parallax dengan cleanup serta reduced-motion fallback. Workspace deteksi yang sudah ada dipertahankan dan tidak terhubung ke preview statis landing.

**Tech Stack:** React 19, TypeScript, Vite, GSAP 3.15.1, ScrollTrigger, Vitest, CSS responsif yang sudah ada.

**Spec:** `docs/superpowers/specs/2026-12-03-kopivision-reference-structure-redesign-design.md`

## Global Constraints

- Brand yang tampil tetap `KopiVision ID`.
- Panel hero dan showcase adalah preview editorial statis, bukan output backend yang disamarkan sebagai analisis pengguna.
- Tidak menampilkan angka confidence, akurasi, diagnosis, atau persentase hasil yang dibuat khusus untuk dekorasi landing.
- Tidak mengubah backend, model, endpoint, skema respons, pipeline klasifikasi, atau aturan diagnosis.
- Landing hanya menjelaskan proses dan mengarahkan pengguna ke `/deteksi`, tanpa input file inline.
- Media foto disimpan lokal di `frontend/public/media/` dan sumber/lisensinya dicatat dengan jujur di `ATTRIBUTION.md`.
- Tidak memakai kode, logo, copy, stylesheet, atau aset dari `apocalypsecoffee.com`.
- Tidak menampilkan selector atau label `Contoh 1` sampai `Contoh 4`.
- Overlay workspace hanya polygon `fill="none"`, tanpa fill, bounding box, circle, nomor, atau label visual tambahan.
- Semua motion memakai transform/opacity, dibersihkan saat unmount, menghormati `prefers-reduced-motion`, dan tetap memiliki fallback normal-flow.
- Tidak menambah dependency frontend baru.

## Review Focus

- Hero desktop harus benar-benar split dengan teks kiri, media berlapis dan panel preview di kanan, bukan hero satu kolom berlatar penuh. Test: `HeroKopiVision.test.tsx` memeriksa class media/panel dan copy preview tanpa angka confidence.
- Landing tidak boleh merender `input[type="file"]`, sementara CTA hero/showcase harus memanggil navigasi ke `/deteksi`. Test: `HalamanBeranda.test.tsx`.
- Reduced motion harus melewati pembuatan timeline/parallax, sedangkan mode normal harus membuat trigger dan cleanup. Test: `useGerakKopiVision.test.ts`.
- Proses horizontal harus tetap terbaca sebagai daftar kartu ketika viewport sempit atau motion dimatikan. Test: `BagianProsesKopiVision.test.tsx` memeriksa semua empat langkah dan teksnya.
- Perubahan landing tidak boleh mengubah perilaku overlay interaktif. Test: `KanvasSegmentasi.test.tsx` tetap memeriksa polygon-outline-only dan semantic roles.

---

### Task 1: Editorial tokens, metadata, media manifest, dan navigasi

**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/src/data/kontenFruitscan.ts`
- Modify: `frontend/src/komponen/BilahNavigasi.tsx`
- Modify: `frontend/src/komponen/BilahNavigasi.test.tsx`
- Modify: `frontend/public/media/ATTRIBUTION.md` only if a currently documented local image is newly assigned to a section

**Interfaces:**
- Produces navigation IDs/labels untuk `beranda`, `jenis-buah`, `proses`, `fase-kopi`, `deteksi`, dan `tentang-kami`.
- Keeps `NAMA_MEREK`, phase data, modal data, and existing backend-facing types compatible.

- [ ] **Step 1: Write failing tests** untuk daftar navigasi editorial dan metadata brand, memastikan tidak ada nama legacy atau label sample lama.
- [ ] **Step 2: Run targeted tests** dengan `cmd /c npm --prefix frontend exec vitest run src/data/kontenKopivision.test.ts src/komponen/BilahNavigasi.test.tsx`; expected: FAIL pada ID/label baru.
- [ ] **Step 3: Update content/navigation and `index.html`** dengan font display/mono yang mendukung ritme editorial, title/description KopiVision, dan label nav yang ringkas. Jangan memuat stylesheet referensi.
- [ ] **Step 4: Run targeted tests** lagi; expected: PASS.
- [ ] **Step 5: Commit** `feat(frontend): establish editorial navigation foundation`.

### Task 2: Announcement bar dan panel preview statis

**Files:**
- Create: `frontend/src/komponen/PitaPengumumanKopi.tsx`
- Create: `frontend/src/komponen/PanelPratinjauLaporan.tsx`
- Create: `frontend/src/komponen/PanelPratinjauLaporan.test.tsx`
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/gaya.css`

**Interfaces:**
- `PitaPengumumanKopi({ saatPindah }: { saatPindah: () => void }): JSX.Element`.
- `PanelPratinjauLaporan({ varian }: { varian: "hero" | "showcase" }): JSX.Element`.
- Panel hanya menghasilkan label editorial aman: `Pratinjau laporan`, `Buah kopi`, `Segmentasi bentuk`, `Fase kematangan`, dan `RGB · HSV · CIELAB`.

- [ ] **Step 1: Write failing static-markup tests** untuk dua varian panel, ketiadaan confidence/akurasi/diagnosis numerik, dan CTA announcement menuju callback.
- [ ] **Step 2: Run targeted test**; expected: FAIL karena komponen belum ada.
- [ ] **Step 3: Implement components** dengan foto lokal nyata sebagai media, panel kaca/transparan yang tidak mengklaim hasil pengguna, dan announcement bar non-dismissible.
- [ ] **Step 4: Add CSS** untuk strip tipis, panel overlay, border, blur, dan fallback tanpa efek berat.
- [ ] **Step 5: Run targeted test**; expected: PASS.
- [ ] **Step 6: Commit** `feat(frontend): add editorial announcement and report preview`.

### Task 3: Hero split dan manifesto typography

**Files:**
- Modify: `frontend/src/komponen/HeroKopiVision.tsx`
- Create: `frontend/src/komponen/HeroKopiVision.test.tsx`
- Create: `frontend/src/komponen/BagianManifestoKopi.tsx`
- Create: `frontend/src/komponen/BagianManifestoKopi.test.tsx`
- Modify: `frontend/src/halaman/HalamanBeranda.tsx`
- Modify: `frontend/src/gaya.css`

**Interfaces:**
- `HeroKopiVision({ saatPindah }: { saatPindah: () => void }): JSX.Element` tetap menjadi entry point hero.
- `BagianManifestoKopi(): JSX.Element` merender manifesto tanpa props/backend.
- Hero memakai `PanelPratinjauLaporan varian="hero"` dan media class yang stabil untuk selector parallax.

- [ ] **Step 1: Write failing tests** untuk struktur `hero-editorial-split`, headline kiri, media utama kanan, panel preview, CTA `Mulai Deteksi`, dan manifesto besar.
- [ ] **Step 2: Run targeted tests**; expected: FAIL terhadap markup saat ini.
- [ ] **Step 3: Rewrite hero markup** menjadi split editorial dengan beberapa foto lokal berorientasi portrait, layer belakang/depan, CTA utama, CTA anchor, dan panel preview statis.
- [ ] **Step 4: Implement manifesto component** sebagai blok typography besar dengan satu pesan produk yang tidak mengklaim akurasi.
- [ ] **Step 5: Add responsive CSS**: dua kolom desktop, satu kolom mobile, crop foto stabil, overlay panel tetap terbaca, dan tidak ada overflow horizontal tak sengaja.
- [ ] **Step 6: Run targeted tests**; expected: PASS.
- [ ] **Step 7: Commit** `feat(frontend): build KopiVision editorial hero`.

### Task 4: Showcase deteksi dan proses horizontal

**Files:**
- Modify: `frontend/src/komponen/BagianPenjelasanDeteksi.tsx`
- Create: `frontend/src/komponen/BagianPenjelasanDeteksi.test.tsx`
- Modify: `frontend/src/komponen/BagianProsesKopiVision.tsx`
- Create: `frontend/src/komponen/BagianProsesKopiVision.test.tsx`
- Modify: `frontend/src/halaman/HalamanBeranda.tsx`
- Modify: `frontend/src/gaya.css`

**Interfaces:**
- `BagianPenjelasanDeteksi({ saatPindah }: { saatPindah: () => void }): JSX.Element` tetap mengarahkan ke `/deteksi` melalui callback dan memakai `PanelPratinjauLaporan varian="showcase"`.
- `BagianProsesKopiVision(): JSX.Element` tetap merender empat langkah dari foto ke hasil dengan class `.proses-editorial-track` dan fallback kartu normal-flow.

- [ ] **Step 1: Write failing tests** untuk showcase bergaya screenshot, CTA halaman deteksi, empat langkah proses, foto lokal, dan ketiadaan input file/sample selector.
- [ ] **Step 2: Run targeted tests**; expected: FAIL terhadap markup/grid lama.
- [ ] **Step 3: Rewrite showcase** menjadi teks besar di kiri dan foto/panel laporan di kanan, tanpa menampilkan angka hasil rekaan.
- [ ] **Step 4: Rewrite process layout** menjadi track horizontal editorial pada desktop dengan kartu yang tetap tersusun vertikal/scrollable pada mobile.
- [ ] **Step 5: Add CSS** untuk gap besar, typography condensed, media crop, sticky/pin-safe track, dan reduced-motion/static fallback.
- [ ] **Step 6: Run targeted tests**; expected: PASS.
- [ ] **Step 7: Commit** `feat(frontend): reshape detection story and process track`.

### Task 5: Parallax dan motion lifecycle

**Files:**
- Modify: `frontend/src/animasi/useGerakKopiVision.ts`
- Modify: `frontend/src/animasi/useGerakKopiVision.test.ts`
- Modify: `frontend/src/gaya.css`

**Interfaces:**
- `buatGerakKopiVision(root: HTMLElement, mesinOverride?: unknown): () => void` tetap menjadi API testable.
- Selector baru mencakup `.hero-editorial-media`, `.hero-editorial-image--back`, `.hero-editorial-image--front`, `.hero-editorial-panel`, `.manifesto-editorial`, dan `.proses-editorial-track`.

- [ ] **Step 1: Extend fake GSAP tests** untuk memeriksa parallax `ScrollTrigger`, entrance sequence, reduced-motion guard, dan pemanggilan cleanup `context.revert()`.
- [ ] **Step 2: Run animation tests**; expected: FAIL karena selector/timeline baru belum ada.
- [ ] **Step 3: Implement motion** memakai `gsap.context`, timeline entrance, `gsap.to`/timeline scrub berbasis transform, `ScrollTrigger.matchMedia` atau guard viewport, dan tidak membuat motion saat reduced motion.
- [ ] **Step 4: Add CSS motion fallback** dengan `will-change` secukupnya, `prefers-reduced-motion: reduce`, serta disable pin/parallax pada mobile kecil.
- [ ] **Step 5: Run animation tests**; expected: PASS.
- [ ] **Step 6: Commit** `feat(frontend): add editorial parallax motion`.

### Task 6: Page composition, responsive polish, dan documentation alignment

**Files:**
- Modify: `frontend/src/halaman/HalamanBeranda.tsx`
- Modify: `frontend/src/App.tsx`
- Modify: `frontend/src/rute.ts` only if new anchors require route helper changes
- Modify: `frontend/src/gaya.css`
- Modify: `DESIGN.md`
- Modify: `README.md`
- Modify: `.impeccable/design.json`
- Modify: `frontend/src/halaman/HalamanBeranda.test.tsx`

**Interfaces:**
- `/` merender announcement, header, hero, manifesto, proses, showcase, cerita, fase, anggota, dan footer tanpa workspace upload.
- `/deteksi` tetap merender `HalamanDeteksi` dan seluruh kontrol deteksi yang ada.
- Back/Forward, unknown route fallback, anchor scroll, dan callback CTA tetap memakai History API ringan.

- [ ] **Step 1: Extend page/route tests** untuk urutan section, anchor baru, route `/deteksi`, unknown route fallback, dan ketiadaan `input[type=file]` pada landing.
- [ ] **Step 2: Run page/route tests**; expected: FAIL bila komposisi lama belum berubah.
- [ ] **Step 3: Compose final landing** dalam urutan editorial yang disepakati, pastikan `BilahNavigasi` dan `PitaPengumumanKopi` bekerja di kedua route tanpa menggandakan upload.
- [ ] **Step 4: Polish responsive CSS** pada breakpoint desktop/tablet/mobile, typography, spacing, focus state, image loading, dan overflow.
- [ ] **Step 5: Align DESIGN/README/.impeccable** dengan CSS aktual, route, preview statis, parallax, atribusi media, dan batas backend.
- [ ] **Step 6: Run page/route tests**; expected: PASS.
- [ ] **Step 7: Commit** `feat(frontend): compose editorial KopiVision landing`.

### Task 7: Full verification and regression gate

**Files:**
- Test: existing frontend test suite, backend test suite, staged diff
- Modify: only if a regression is found in the preceding tasks

- [ ] **Step 1: Run frontend tests**: `cmd /c npm --prefix frontend test`; expected: all tests pass.
- [ ] **Step 2: Run frontend build**: `cmd /c npm --prefix frontend run build`; expected: TypeScript and Vite build succeed.
- [ ] **Step 3: Run backend tests**: `PYTHONPATH=backend .venv/Scripts/python.exe -m pytest backend/tests -q`; expected: backend remains green and unchanged.
- [ ] **Step 4: Run `git diff --check`** and audit that no backend/model/pipeline file changed.
- [ ] **Step 5: Run textual audits** for `Contoh 1`–`Contoh 4`, `role="img"` on the interactive SVG, fake confidence/accuracy copy, and references to `apocalypsecoffee.com` in rendered frontend code.
- [ ] **Step 6: Record browser limitation** if Chromium is still unavailable. Do not claim E2E or screenshot verification without a browser executable.
- [ ] **Step 7: Commit** any final test-only correction separately, then report exact evidence.
