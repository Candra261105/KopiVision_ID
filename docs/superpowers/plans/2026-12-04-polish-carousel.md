# KopiVision Polish Carousel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Carousel berputar dengan jelas dan halaman lebih rapi mengikuti arah visual referensi.

**Architecture:** Pertahankan React dan CSS yang ada. Gunakan posisi kartu relatif terhadap indeks aktif untuk gerak berperspektif, tanpa mengganti sistem scroll atau deteksi.

**Tech Stack:** TypeScript, React, CSS, GSAP, Vite, Vitest, Playwright. Backend Python/FastAPI tidak diubah.

**Spec:** `docs/superpowers/specs/2026-12-04-polish-carousel-design.md`

## Global Constraints
- Menu: Beranda → Fase Kematangan → Cerita Kopi → Tentang Kami.
- Foto hero PNG asli, autoplay 5000 ms, pause hover/fokus, titik, ArrowLeft/ArrowRight, serta reduced motion dipertahankan.
- Native scroll dipertahankan. Tidak menambah dependensi.
- Jangan mengubah KanvasSegmentasi.tsx, backend, model, atau perilaku deteksi.
- Desktop dan HP tidak boleh overflow horizontal.

## Review Focus
- Perpindahan foto kelima ke pertama tidak membuat kartu melintas mendadak di depan.
- Klik titik berulang saat transisi tidak meninggalkan gambar kosong.
- Fokus keyboard tetap menahan autoplay ketika pointer meninggalkan carousel.
- Reduced motion menonaktifkan autoplay dan transisi.
- Pada 390 px dan 1440 px, menu dan isi tetap terbaca tanpa overflow.

---

### Task 1: Carousel dan navigasi
**Files:** `frontend/src/komponen/HeroKopiVision.tsx`, `frontend/src/gayaLanding.css`, `frontend/src/data/kontenFruitscan.ts`, `frontend/src/komponen/HeroKopiVision.test.tsx`, `frontend/src/data/kontenKopivision.test.ts`, `tests/browser/verify_landing.py`.

**Interfaces:** Pertahankan `HeroKopiVision({ saatPindah }: PropertiHeroKopiVision)` dan `DAFTAR_NAVIGASI`.

- [x] Tambahkan pengujian browser posisi awal/tengah/akhir transisi, wrap 5→1, klik titik cepat, dan pause fokus yang bertahan setelah pointer keluar. Assert satu foto aktif dan semua foto memiliki naturalWidth > 0.
- [x] Jalankan pengujian baru untuk mengidentifikasi kegagalan sebelum memperbaiki kode.
- [x] Perbaiki gerak transform kartu dan pemuatan foto bila bukti menunjukkan masalah. Hindari perubahan opacity sebagai satu-satunya gerak.
- [x] Pastikan urutan menu sesuai DOM. Perubahan lokal dari sesi sebelumnya diperiksa, tidak ditimpa.
- [x] Jalankan `npm.cmd test` di frontend. Semua pengujian harus lulus.

### Task 2: Perapihan visual terarah
**Files:** `frontend/src/gayaLanding.css`, `frontend/src/komponen/BilahNavigasi.tsx`, `tests/browser/verify_landing.py`.

**Interfaces:** Pertahankan anchor bagian dan kelas komponen yang digunakan pengujian.

- [x] Ambil screenshot sebelum perubahan di 390×844, 768×1024, 1440×900. Catat masalah konkret pada jarak, keterbacaan, garis tepi, dan proporsi hero.
- [x] Tambahkan assertion overflow nol pada viewport tersebut dan reduced motion tanpa transisi/autoplay.
- [x] Rapikan hanya masalah yang terbukti. Gunakan font dan warna yang ada, tanpa kartu/dekorasi baru.
- [x] Verifikasi screenshot sesudah perubahan, fokus keyboard, dan tautan anchor. Screenshot dipakai untuk menilai tampilan, bukan mengklaim kesamaan piksel.

### Task 3: Verifikasi dan laporan
**Files:** `docs/HASIL_REBUILD_UIUX_20261204.md`.

**Interfaces:** Laporan membedakan hasil lokal, produksi, dan cakupan yang belum diuji.

- [x] Jalankan `npm.cmd test` dan `npm.cmd run build` secara terpisah dan periksa exit code.
- [x] Jalankan `tests/browser/verify_landing.py` dengan Python virtualenv proyek terhadap server lokal.
- [x] Catat hasil, lokasi bukti, batasan foto anggota, serta belum adanya pengujian perangkat fisik.
- [x] Jelaskan TypeScript untuk frontend, CSS dan HTML untuk presentasi, Python untuk backend dan pengolahan citra. React/FastAPI/GSAP adalah library/framework, bukan bahasa.
- [x] Periksa diff akhir agar tidak ada perubahan deteksi, kredensial, atau file referensi yang ikut terbawa. Commit/push hanya bila diizinkan pengguna.

## Hasil
- Seluruh perintah verifikasi lulus di dev server dan preview build produksi.
- Satu temuan penting reviewer diperbaiki lewat tes RED→GREEN: fokus tersangkut setelah tombol Jeda berubah mengikuti reduced motion.
- Kekurangan cakupan minor: belum mengukur setiap frame wrap/klik cepat, belum menguji hover saja serta persistensi Jeda/Putar secara terpisah.
- Pengguna menyetujui push ke GitHub dan ZIP pada 4 Desember 2026. Paket dibuat dari commit rilis yang sama, tanpa file tidak terlacak.
