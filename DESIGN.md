---
name: KopiVision ID
description: Aplikasi pengolahan citra digital untuk segmentasi dan klasifikasi kematangan buah kopi berbasis YOLO26n-seg, OpenCV, dan ruang warna RGB/HSV/CIELAB.
colors:
  ink: "#0d0d0d"
  paper: "#f0ede8"
  cream: "#e8e5de"
  orange: "#e06d2d"
  orange-terang: "#f18b52"
  green: "#20382a"
  sage: "#dfe3c8"
  espresso: "#271912"
  limau: "#d7e87a"
  kelas-mentah: "rgb(46, 204, 113)"
  kelas-setengah-matang: "rgb(241, 196, 15)"
  kelas-matang: "rgb(231, 76, 60)"
  kelas-lewat-matang: "rgb(142, 68, 173)"
  kelas-kering: "rgb(90, 90, 90)"
typography:
  poster:
    fontFamily: "\"Bebas Neue\", sans-serif"
    fontSize: "clamp(68px, 6.65vw, 130px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Manrope, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  mono:
    fontFamily: "\"DM Mono\", \"SFMono-Regular\", Consolas, monospace"
    fontSize: "0.68rem"
    fontWeight: 500
    letterSpacing: "0.09em"
rounded:
  card: "22px"
  pill: "999px"
  dot: "50%"
  hero-photo: "18px"
spacing:
  container: "min(1704px, calc(100% - clamp(20px, 4.5vw, 84px) * 2))"
  section: "clamp(60px, 6vw, 112px)"
  gap: "clamp(18px, 2vw, 36px)"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    minHeight: "58px"
    padding: "12px 28px"
  nav-bar:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    minHeight: "clamp(64px, 5.2vw, 94px)"
    borderBottom: "1px solid #c9c6bf"
  report-panel:
    backgroundColor: "#141414"
    textColor: "{colors.paper}"
    rounded: "{rounded.card}"
    padding: "16px"
  process-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
---

# Design System: KopiVision ID

## Overview

Landing mengikuti komposisi `Downloads/uiux/Screenshot (380–387)`: headline empat baris, dua kolom fotografi bergerak, manifesto gelap, fase horizontal di bidang oranye, empat kartu proses, dan empat kartu spesifikasi. Situs Apocalypse dipakai sebagai rujukan gerak, bukan sumber klaim model. Workspace deteksi tetap terpisah di `/deteksi`.

- **Key Characteristics:**
  - Kertas `#f0ede8`, tinta `#0d0d0d`, oranye `#e06d2d`, panel gelap `#141414`.
  - Bebas Neue untuk headline kapital, Manrope untuk isi, DM Mono untuk navigasi, label, dan angka. WOFF2 di-host lokal.
  - Kartu foto membulat dengan bayangan offset hitam, tombol pil berbingkai tebal.
  - Foto asli dari `frontend/public/media/` dengan atribusi di footer, tanpa aset dari situs referensi.
  - Landing tidak menampilkan upload, confidence, diagnosis, atau persentase rekaan.

## Colors

- **Paper** (`#f0ede8`): hero dan kartu proses/fase.
- **Ink** (`#0d0d0d`): judul, pita pengumuman, latar manifesto/workspace.
- **Orange** (`#e06d2d`): baris kedua hero, tombol, label, dan bidang fase.
- **Cream** (`#e8e5de`): bilah navigasi.
- **Panel** (`#141414`): kanvas kosong, inspeksi, dan kartu spesifikasi.
- Token hijau/sage lama tetap tersedia untuk komponen dasar, bukan arah visual landing baru.

**The Maturity Color Fidelity Rule.** Lima warna kelas kematangan hanya dipakai pada outline segmentasi dan lencana kelas. Warna tombol dan aksen tidak boleh memakai palet kelas agar pemetaan warna tidak rancu.

## Typography

- **Poster** (Bebas Neue, `clamp(68px, 6.65vw, 130px)`, `0.98`): empat baris hero. Tidak lagi memakai pembuka serif.
- **Body** (Manrope, `1rem`, `1.7`): paragraf dan deskripsi kartu.
- **Mono** (DM Mono): navigasi, label, kode fase, dan data. Tombol utama memakai font poster.

## Layout

Urutan landing: pita/header → hero → manifesto → fase → proses → showcase deteksi → cerita kopi → anggota dalam `<details>` → spesifikasi/footer.

Wadah maksimal 1704px dengan gutter 4.5vw. Hero memakai kisi 1.08fr/.92fr, empat baris headline di kiri dan dua kolom foto yang berputar berlawanan arah di kanan. Proses empat kolom desktop, dua kolom tablet, satu kolom ponsel. Fase diurutkan mentah, setengah matang, matang, lewat matang, kering.

Breakpoint: 1150px untuk menu seluler/proses dua kolom, 760px untuk layout satu kolom, 440px untuk spesifikasi satu kolom. Pin fase hanya aktif pada lebar ≥1000px, tinggi ≥680px, dan tanpa reduced motion. Tinggi panggung mengikuti viewport dikurangi tinggi header yang diukur. Layar kecil/pendek memakai gulir horizontal asli.

## Elevation & Depth

- Bayangan offset hitam pada tombol, kartu fase, dan kartu proses mengikuti screenshot.
- Panel workspace memakai garis `#34322e`, tanpa glow atau blur.

## Shapes

- Foto hero 18px, kartu fase 25px, proses/spesifikasi 22px, panel workspace 18–24px.
- Tombol utama dan lencana memakai pil 999px.
- Biji kopi dekoratif berasal dari potongan foto transparan, bukan bentuk geometri.

## Components

### Navigation

Bilah penuh menempel di atas, latar cream tanpa blur. Logo fotografi di kiri, tautan mono di tengah, tombol oranye "Deteksi Buah" di kanan. ID navigasi dan kunci modal lama tetap dipertahankan.

### Buttons

- **Primary:** oranye, teks hitam, pil, garis hitam 2px, tinggi minimum 58px.
- **Secondary hero:** pil paper dengan garis/bayangan yang sama.

### Cards

- **Proses:** foto di atas, label, judul dan deskripsi di bawah. Sedikit rotasi bergantian.
- **Fase:** foto di atas, badge warna kelas, judul berupa tombol pemusatan, deskripsi. Pada pin desktop foto menyesuaikan sisa tinggi agar teks tetap terbaca.
- **Anggota:** bagian opsional yang dapat dibuka, dengan placeholder nama/NPM tetap dipertahankan.

### Segmentation Overlay

Polygon transparan menjadi area klik penuh. Outline memakai `vector-effect: non-scaling-stroke`. Nomor buah diletakkan di centroid. Fokus keyboard memakai outline yang sama, tanpa kotak pembatas.

## Motion

GSAP/ScrollTrigger di atas native scroll, tanpa Lenis. Kolom hero baru berjalan setelah gambar selesai di-decode, lalu berhenti ketika hero di luar layar atau tab tersembunyi. Checkbox "Jeda gerak foto" memberi kontrol langsung dan juga menjeda ornamen. Parallax, reveal kata manifesto, dan track fase tidak memakai state React per frame. Geometri kartu di-cache pada refresh. Deep-link awal diselaraskan sesudah font/gambar dan pin siap.

`gsap.matchMedia()` mengelola breakpoint/reduced motion. Cleanup melepas listener/observer, mengembalikan style lewat context, dan membuang pin saat pindah route. Refresh hanya saat gambar/font/layout berubah, bukan setiap scroll. Reduced motion menampilkan semua kata tanpa pin/parallax dan mempertahankan gulir horizontal asli.

## Do's and Don'ts

### Do

- Pakai foto asli dan cantumkan atribusi di `/media/ATTRIBUTION.md`.
- Ikuti komposisi screenshot, sambil mempertahankan fakta produk dan alur deteksi.
- Tampilkan metrik hanya di halaman deteksi, bukan di landing.

### Don't

- Jangan menampilkan upload, confidence, diagnosis, atau akurasi rekaan di landing.
- Jangan mengubah warna outline kelas menjadi oranye atau limau.
- Jangan menyatakan tampilan identik atau scroll selalu 60 FPS hanya dari hasil tes otomatis.
- Jangan mengubah `KanvasSegmentasi.tsx` untuk mengejar gaya landing.
