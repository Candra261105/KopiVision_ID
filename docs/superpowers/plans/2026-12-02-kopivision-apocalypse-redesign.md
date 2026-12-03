# KopiVision ID Editorial Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah frontend menjadi dua route `KopiVision ID`: landing page editorial bergaya coffee brand di `/` dan workspace deteksi terpisah di `/deteksi`, dengan foto kopi lokal, animasi GSAP yang aksesibel, dan overlay hasil berupa outline poligon saja.

**Architecture:** Pertahankan React + Vite + TypeScript dan kontrak FastAPI yang ada. Tambahkan routing ringan berbasis `window.history` tanpa router besar, pisahkan shell landing dari shell deteksi, dan tempatkan animasi GSAP dalam hook/modul yang memiliki cleanup. Komponen deteksi tetap memakai API dan state yang ada, tetapi dipindahkan ke halaman `/deteksi` dan `KanvasSegmentasi` diubah agar tidak merender kotak, lingkaran, atau nomor.

**Tech Stack:** React 19, TypeScript 7, Vite 8, Vitest, GSAP + ScrollTrigger, FastAPI existing API, media lokal di `frontend/public/media/`.

**Spec:** `docs/superpowers/specs/2026-12-02-kopivision-apocalypse-redesign-design.md`

## Global Constraints

- Nama yang tampil di antarmuka adalah **KopiVision ID**.
- Route landing adalah `/`, route alat deteksi adalah `/deteksi`, dan route tidak dikenal diarahkan ke `/`.
- Target penggunaan tetap lokal melalui `run_all.cmd`; tidak menambahkan konfigurasi deployment produksi.
- Pipeline backend, model, aturan klasifikasi, endpoint, dan format respons tidak diubah.
- Semua visual utama harus berasal dari `frontend/public/media/`; tidak memakai hotlink eksternal, gambar hasil CSS, atau aset Apocalypse Coffee.
- UI tidak boleh menampilkan `Contoh 1`, `Contoh 2`, `Contoh 3`, `Contoh 4`, atau tombol foto contoh.
- Overlay hasil tidak boleh merender bounding box, circle, nomor, atau label di atas buah. Seleksi hanya menebalkan outline poligon.
- Animasi harus membersihkan GSAP context/ScrollTrigger saat unmount dan menghormati `prefers-reduced-motion`.
- Copy memakai konten edukasi proyek yang sudah ada dan tidak menambahkan klaim akurasi baru.
- Penamaan komponen, fungsi, dan class baru mengikuti Bahasa Indonesia yang sudah dipakai proyek.

## Review Focus

- Refresh langsung pada `/deteksi`: dev server harus mengembalikan aplikasi dan route tetap terbaca, bukan 404. **Test:** uji route dengan `window.history.pushState`, reload browser melalui Playwright, dan pastikan judul halaman deteksi muncul.
- Route tidak dikenal `/abc`: harus kembali ke landing `/`, bukan menampilkan halaman kosong. **Test:** set `window.history` ke `/abc`, dispatch `popstate`, lalu assert landing headline dan URL `/`.
- Kamera ditolak/tidak tersedia: pengguna harus mendapat pesan jelas dan tetap bisa memilih file tanpa reload. **Test:** mock `getUserMedia` reject dan assert pesan + tombol unggah tetap aktif.
- Klik objek pada hasil deteksi: hanya contour objek yang terpilih berubah, tanpa elemen `.kotak-*`, circle SVG, atau nomor. **Test:** render `KanvasSegmentasi`, klik polygon, assert stroke polygon dan assert tidak ada circle/text/rect overlay.
- Reduced motion: konten langsung terlihat dan tidak ada ScrollTrigger aktif untuk gerak scroll. **Test:** mock `matchMedia('(prefers-reduced-motion: reduce)')` dan assert hook tidak membuat trigger.

---

### Task 1: Tambahkan dependency animasi dan kontrak routing ringan

**Files:**
- Modify: `frontend/package.json`
- Modify: `frontend/package-lock.json`
- Create: `frontend/src/rute.ts`
- Create: `frontend/src/rute.test.ts`
- Modify: `frontend/src/App.tsx`

**Interfaces:**
- Produces `BacaRute(): "beranda" | "deteksi"`.
- Produces `pindahKeRute(rute: "beranda" | "deteksi"): void`, menggunakan `history.pushState` lalu mengirim event `popstate`.
- `App` merender landing untuk `/` dan halaman deteksi untuk `/deteksi`, serta mengarahkan path lain ke `/`.

- [ ] **Step 1: Tulis test gagal untuk route dan fallback**

  Di `frontend/src/rute.test.ts`, uji `BacaRute()` untuk `/`, `/deteksi`, dan `/abc`. Uji `pindahKeRute("deteksi")` memanggil `pushState` dengan `/deteksi` dan event `popstate`.

- [ ] **Step 2: Jalankan test route untuk memastikan gagal**

  Run: `cmd /c npm --prefix frontend exec vitest run src/rute.test.ts`

  Expected: FAIL karena `rute.ts` belum ada.

- [ ] **Step 3: Implementasikan `frontend/src/rute.ts` dan integrasikan state route di `App.tsx`**

  Tambahkan `gsap` dependency pada versi stabil yang kompatibel dengan proyek, lalu pasang dependency lockfile menggunakan `cmd /c npm --prefix frontend install`. `App` mendengarkan `popstate`, memanggil `BacaRute`, dan memanggil `replaceState` ke `/` saat path tidak dikenal. Jangan menambahkan router package.

- [ ] **Step 4: Jalankan test route dan build TypeScript**

  Run: `cmd /c npm --prefix frontend exec vitest run src/rute.test.ts` dan `cmd /c npm --prefix frontend run build`

  Expected: test route PASS dan build sukses.

- [ ] **Step 5: Commit**

  ```bash
  git add frontend/package.json frontend/package-lock.json frontend/src/rute.ts frontend/src/rute.test.ts frontend/src/App.tsx
  git commit -m "feat(frontend): tambah routing landing dan halaman deteksi"
  ```

### Task 2: Perbarui data konten dan identitas KopiVision ID

**Files:**
- Modify: `frontend/src/data/kontenFruitscan.ts`
- Modify: `frontend/src/komponen/IkonVektor.tsx`
- Modify: `frontend/src/komponen/BilahNavigasi.tsx`
- Modify: `frontend/index.html`
- Modify: `frontend/src/data/kontenFruitscan.ts` tests or add `frontend/src/data/kontenKopivision.test.ts`

**Interfaces:**
- `DAFTAR_NAVIGASI` berisi link route/anchor yang dipakai shell landing dan link route deteksi.
- Wordmark/logo yang dirender BilahNavigasi menampilkan `KopiVision ID` dan ikon bertema kopi.
- Metadata HTML memakai title/deskripsi KopiVision ID.

- [ ] **Step 1: Tulis test gagal untuk identitas dan larangan sample label**

  Assert konten navigasi/brand memuat `KopiVision ID`, tidak memuat `FRUITSCAN`, dan tidak ada item berlabel `Contoh 1` sampai `Contoh 4`.

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

  Run: `cmd /c npm --prefix frontend exec vitest run src/data/kontenKopivision.test.ts`

  Expected: FAIL karena data lama masih memakai FRUITSCAN dan sample PCT.

- [ ] **Step 3: Ganti data brand, nav, copy, dan logo**

  Pertahankan data fase, konten edukasi, anggota, dan modal yang masih relevan. Hapus `FOTO_CONTOH_PCT` dari data yang dikonsumsi UI. Ubah label brand, aria-label, title, meta description, theme-color, dan favicon ke KopiVision ID/kopi. Jangan mengarang nama anggota atau statistik akurasi.

- [ ] **Step 4: Jalankan test dan build**

  Run: `cmd /c npm --prefix frontend exec vitest run src/data/kontenKopivision.test.ts` dan `cmd /c npm --prefix frontend run build`

  Expected: PASS dan build sukses.

- [ ] **Step 5: Commit**

  ```bash
  git add frontend/src/data/kontenFruitscan.ts frontend/src/komponen/IkonVektor.tsx frontend/src/komponen/BilahNavigasi.tsx frontend/index.html frontend/src/data/kontenKopivision.test.ts
  git commit -m "refactor(frontend): ubah identitas UI menjadi KopiVision ID"
  ```

### Task 3: Bangun shell landing editorial di `/`

**Files:**
- Create: `frontend/src/halaman/HalamanBeranda.tsx`
- Create: `frontend/src/komponen/HeroKopiVision.tsx`
- Create: `frontend/src/komponen/BagianCeritaKopi.tsx`
- Create: `frontend/src/komponen/BagianPenjelasanDeteksi.tsx`
- Create: `frontend/src/komponen/BagianProsesKopiVision.tsx`
- Modify: `frontend/src/komponen/BagianFaseKopi.tsx`
- Modify: `frontend/src/komponen/BagianAnggota.tsx`
- Modify: `frontend/src/komponen/BagianTentangKami.tsx`
- Modify: `frontend/src/App.tsx`
- Create: `frontend/src/halaman/HalamanBeranda.test.tsx`

**Interfaces:**
- `HalamanBeranda` menerima callback route `saatPindah: (rute: "deteksi") => void`.
- `BagianPenjelasanDeteksi` menampilkan penjelasan statis dan memanggil callback, tanpa input file/kamera.
- Semua komponen memakai path media lokal yang sudah ada.

- [ ] **Step 1: Tulis test gagal untuk struktur landing**

  Assert landing mempunyai headline KopiVision, CTA `Mulai Deteksi`, section penjelasan deteksi, lima fase kematangan, dan tidak mempunyai input `type="file"`, `Contoh 1`, atau `Contoh 2`.

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

  Run: `cmd /c npm --prefix frontend exec vitest run src/halaman/HalamanBeranda.test.tsx`

  Expected: FAIL karena landing masih merender `BagianDeteksiBuah` sebagai alat.

- [ ] **Step 3: Implementasikan landing dan ubah `App.tsx`**

  Susun urutan hero, ticker keunggulan, cerita Arabika, fase, penjelasan deteksi, proses, anggota, dan tentang/footer. CTA memakai `pindahKeRute("deteksi")`. Foto utama pilih dari `hero/`, `phases/`, dan `story/` berdasarkan crop nyata, tanpa caption di bawah foto. Modal informasi dipertahankan hanya pada cerita/tentang bila masih dipakai.

- [ ] **Step 4: Jalankan test dan build**

  Run: `cmd /c npm --prefix frontend exec vitest run src/halaman/HalamanBeranda.test.tsx` dan `cmd /c npm --prefix frontend run build`

  Expected: PASS dan build sukses.

- [ ] **Step 5: Commit**

  ```bash
  git add frontend/src/halaman frontend/src/komponen frontend/src/App.tsx
  git commit -m "feat(frontend): bangun landing editorial KopiVision ID"
  ```

### Task 4: Pisahkan workspace deteksi ke halaman `/deteksi`

**Files:**
- Create: `frontend/src/halaman/HalamanDeteksi.tsx`
- Modify: `frontend/src/komponen/BagianDeteksiBuah.tsx`
- Modify: `frontend/src/App.tsx`
- Create/modify: `frontend/src/halaman/HalamanDeteksi.test.tsx`

**Interfaces:**
- `HalamanDeteksi` menerima callback `saatKembali: () => void`.
- `BagianDeteksiBuah` tetap memanggil `deteksiGambar(berkas, metodeDenoise, namaBerkas)` dan mengelola state hasil yang sama.
- Error kamera menghasilkan pesan yang terlihat dan tidak mengunci input unggah.

- [ ] **Step 1: Tulis test gagal untuk halaman deteksi dan fallback kamera**

  Assert `/deteksi` menampilkan heading alat, tombol `Unggah Foto`, tombol `Buka Kamera`, dan tidak menampilkan teks sample. Mock `navigator.mediaDevices.getUserMedia` reject lalu assert pesan error dan tombol unggah tetap ada.

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

  Run: `cmd /c npm --prefix frontend exec vitest run src/halaman/HalamanDeteksi.test.tsx`

  Expected: FAIL karena komponen masih terikat pada layout section landing dan sample selector.

- [ ] **Step 3: Implementasikan shell halaman dan layout input/hasil**

  Pindahkan heading/preview awal ke layout dua kolom yang mengikuti screenshot pengguna: penjelasan di kiri, foto kopi asli dan panel keluaran di kanan. `BagianDeteksiBuah` menjadi alat yang dirender oleh `HalamanDeteksi`, tanpa `FOTO_CONTOH_PCT`, tanpa fungsi `tanganiPilihContoh`, dan tanpa kartu foto contoh. Tambahkan fallback error kamera yang menawarkan klik unggah lagi.

- [ ] **Step 4: Jalankan test, frontend test suite, dan build**

  Run: `cmd /c npm --prefix frontend exec vitest run src/halaman/HalamanDeteksi.test.tsx`, `cmd /c npm --prefix frontend test`, dan `cmd /c npm --prefix frontend run build`

  Expected: semua PASS dan build sukses.

- [ ] **Step 5: Commit**

  ```bash
  git add frontend/src/halaman frontend/src/komponen/BagianDeteksiBuah.tsx frontend/src/App.tsx
  git commit -m "feat(frontend): pisahkan workspace deteksi ke route deteksi"
  ```

### Task 5: Ubah overlay hasil menjadi outline poligon tanpa kotak

**Files:**
- Modify: `frontend/src/komponen/KanvasSegmentasi.tsx`
- Modify: `frontend/src/lib/bantuDeteksi.ts` bila helper lama dipakai hanya untuk label/box
- Create/modify: `frontend/src/komponen/KanvasSegmentasi.test.tsx`

**Interfaces:**
- `KanvasSegmentasi` mempertahankan props `gambarSrc`, `daftarObjek`, `ruangWarna`, `idTerpilih`, dan `saatPilihObjek`.
- Setiap objek menghasilkan tepat satu `<polygon>` interaktif berdasarkan `objek.poligon`.

- [ ] **Step 1: Tulis test gagal untuk overlay tanpa marker**

  Render dengan dua objek, klik polygon pertama, lalu assert: jumlah polygon dua, objek pertama memiliki stroke selected, tidak ada `circle`, `text`, `rect`, atau class bounding-box, dan objek kedua tidak mendapat stroke selected.

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

  Run: `cmd /c npm --prefix frontend exec vitest run src/komponen/KanvasSegmentasi.test.tsx`

  Expected: FAIL karena implementasi sekarang merender circle dan text nomor.

- [ ] **Step 3: Sederhanakan render SVG**

  Hapus `hitungTitikTengah`, label nomor, circle, dan semua rectangle. Gunakan fill transparan rendah untuk objek biasa, stroke fase tipis untuk objek biasa, stroke putih/crema lebih tebal untuk objek terpilih, dan `opacity` rendah pada objek lain saat ada seleksi. Pertahankan role button, keyboard Enter/Space, dan aria-label pada `<g>`.

- [ ] **Step 4: Jalankan test dan build**

  Run: `cmd /c npm --prefix frontend exec vitest run src/komponen/KanvasSegmentasi.test.tsx` dan `cmd /c npm --prefix frontend run build`

  Expected: PASS dan build sukses.

- [ ] **Step 5: Commit**

  ```bash
  git add frontend/src/komponen/KanvasSegmentasi.tsx frontend/src/lib/bantuDeteksi.ts frontend/src/komponen/KanvasSegmentasi.test.tsx
  git commit -m "fix(frontend): tampilkan seleksi buah sebagai outline poligon"
  ```

### Task 6: Tambahkan animasi GSAP/ScrollTrigger yang aman

**Files:**
- Create: `frontend/src/animasi/useGerakKopiVision.ts`
- Create: `frontend/src/animasi/useGerakKopiVision.test.ts`
- Modify: `frontend/src/halaman/HalamanBeranda.tsx`
- Modify: `frontend/src/gaya.css`

**Interfaces:**
- `useGerakKopiVision(rootRef: React.RefObject<HTMLElement | null>): void` membuat timeline/ScrollTrigger dalam scope root dan membersihkan context saat unmount.

- [ ] **Step 1: Tulis test reduced-motion dan cleanup**

  Mock `matchMedia` untuk reduced motion dan assert hook tidak membuat ScrollTrigger. Untuk mode normal, mock GSAP context dan assert `revert()` dipanggil pada cleanup.

- [ ] **Step 2: Jalankan test untuk memastikan gagal**

  Run: `cmd /c npm --prefix frontend exec vitest run src/animasi/useGerakKopiVision.test.ts`

  Expected: FAIL karena hook belum ada.

- [ ] **Step 3: Implementasikan hook animasi**

  Register `ScrollTrigger` sekali. Gunakan `gsap.context()` untuk hero entrance satu kali, ticker yang pause saat hover/focus, dan panel fase/proses dengan scrub ringan. Gunakan `gsap.matchMedia()` atau pemeriksaan media query untuk reduced motion. Jangan membuat animasi infinite tanpa kontrol atau animasi layout property yang berat.

- [ ] **Step 4: Integrasikan hook dan aturan CSS motion**

  Pasang ref root pada `HalamanBeranda`, beri data/class target yang stabil, tambahkan hover/press/focus state, dan pastikan konten tidak tersembunyi permanen ketika motion dikurangi.

- [ ] **Step 5: Jalankan test dan build**

  Run: `cmd /c npm --prefix frontend exec vitest run src/animasi/useGerakKopiVision.test.ts`, `cmd /c npm --prefix frontend test`, dan `cmd /c npm --prefix frontend run build`

  Expected: semua PASS dan build sukses.

- [ ] **Step 6: Commit**

  ```bash
  git add frontend/src/animasi frontend/src/halaman/HalamanBeranda.tsx frontend/src/gaya.css
  git commit -m "feat(frontend): tambah gerak editorial dengan GSAP"
  ```

### Task 7: Terapkan sistem visual responsive dan metadata akhir

**Files:**
- Modify: `frontend/src/gaya.css`
- Modify: `frontend/index.html`
- Modify: `frontend/src/komponen/BilahNavigasi.tsx`
- Modify: `frontend/src/halaman/HalamanBeranda.tsx`
- Modify: `frontend/src/halaman/HalamanDeteksi.tsx`
- Modify: `frontend/public/media/ATTRIBUTION.md` jika ada aset tambahan

**Interfaces:**
- Desktop layout mengikuti split editorial, mobile menumpuk teks sebelum visual.
- Semua kontrol interaktif minimal 44px pada mobile dan memiliki focus-visible ring.
- Header menampilkan route aktif tanpa bergantung pada IntersectionObserver untuk halaman deteksi.

- [ ] **Step 1: Tulis checklist visual/accessibility sebagai test atau assertion browser**

  Tambahkan assertions yang memeriksa `lang="id"`, title KopiVision, alt text foto, tidak ada horizontal overflow pada 390px, nav mobile dapat dibuka, dan `/deteksi` mempunyai heading yang benar.

- [ ] **Step 2: Implementasikan CSS responsive**

  Ganti token FRUITSCAN yang tersisa dengan token KopiVision, buat hero/split/panel/fase/proses/footer untuk desktop dan mobile, serta buat state route deteksi. Jangan memakai gradient sebagai pengganti foto utama atau menambahkan caption di bawah visual.

- [ ] **Step 3: Jalankan pemeriksaan browser**

  Jalankan dev server dengan `run_all.cmd` atau dua command yang sudah dipakai proyek. Uji pada `1366x768`, `1024x768`, `768x1024`, dan `390x844`: load `/`, klik `Mulai Deteksi`, refresh `/deteksi`, kembali ke `/`, buka menu mobile, dan uji overlay hasil.

- [ ] **Step 4: Jalankan seluruh verifikasi**

  Run: `cmd /c npm --prefix frontend test`, `cmd /c npm --prefix frontend run build`, dan `$env:PYTHONPATH="backend"; .venv\Scripts\python.exe -m pytest backend/tests -v`

  Expected: seluruh test frontend/backend PASS dan build sukses.

- [ ] **Step 5: Commit**

  ```bash
  git add frontend/src/gaya.css frontend/index.html frontend/src/komponen/BilahNavigasi.tsx frontend/src/halaman frontend/public/media/ATTRIBUTION.md
  git commit -m "style(frontend): poles responsive layout KopiVision ID"
  ```

### Task 8: Review visual akhir dan dokumentasi

**Files:**
- Modify: `DESIGN.md`
- Modify: `PRODUCT.md`
- Modify: `README.md`
- Create: `frontend/src/e2e/` only if the existing Playwright setup requires a dedicated test location

- [ ] **Step 1: Jalankan inspeksi visual dan interaksi end-to-end**

  Ambil screenshot landing dan halaman deteksi pada desktop/mobile. Uji upload foto lokal, response API, klik polygon, tab ruang warna, reset, camera fallback, Back/Forward, dan reduced motion.

- [ ] **Step 2: Audit sisa identitas lama dan sample UI**

  Search `FRUITSCAN`, `Contoh 1`, `Contoh 2`, `contoh_pct`, dan `KopiVision` pada frontend. Hanya `KopiVision ID` yang boleh tampil sebagai brand. Path foto uji lama boleh tetap ada bila dipakai test backend, tetapi tidak boleh dirender sebagai selector sample di UI.

- [ ] **Step 3: Perbarui dokumentasi**

  Jelaskan route `/` dan `/deteksi`, cara menjalankan lokal, perilaku kamera fallback, sumber media lokal, dan fakta bahwa overlay memakai segmentation polygon tanpa bounding box.

- [ ] **Step 4: Jalankan verifikasi final dan cek status Git**

  Run: `cmd /c npm --prefix frontend test`, `cmd /c npm --prefix frontend run build`, `$env:PYTHONPATH="backend"; .venv\Scripts\python.exe -m pytest backend/tests -v`, `git diff --check`, dan `git status --short`.

  Expected: semua test PASS, tidak ada whitespace error, dan file riset/test_images pre-existing tetap tidak staged.

- [ ] **Step 5: Commit**

  ```bash
  git add DESIGN.md PRODUCT.md README.md frontend
  git commit -m "docs: catat struktur dan penggunaan KopiVision ID"
  ```

## Handoff

Rencana ini belum mengubah kode. Implementer harus membaca dokumen spesifikasi dan mengerjakan task berurutan. Setelah setiap task, jalankan test yang ditentukan sebelum melanjutkan. Backend tidak boleh disentuh kecuali ada kegagalan kompatibilitas yang dibuktikan oleh test.
