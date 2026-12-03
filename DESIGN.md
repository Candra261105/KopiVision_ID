---
name: KopiVision ID
description: Aplikasi pengolahan citra digital untuk deteksi segmentasi dan klasifikasi kematangan buah kopi berbasis YOLO26n-seg, OpenCV grayscale, dan ruang warna RGB/HSV/CIELAB.
colors:
  krem: "#f5e6c8"
  krem-lembut: "#fffaf0"
  espresso: "#271912"
  cokelat: "#6b3e26"
  hijau-hutan: "#214c35"
  hijau: "#3c7650"
  limau: "#d7e87a"
  merah-ceri: "#b74735"
  kuning-matang: "#d79a2b"
  putih: "#ffffff"
  teks-ink: "#2c241e"
  teks-muted: "#75695d"
  kelas-mentah: "rgb(46, 204, 113)"
  kelas-setengah-matang: "rgb(241, 196, 15)"
  kelas-matang: "rgb(231, 76, 60)"
  kelas-lewat-matang: "rgb(142, 68, 173)"
  kelas-kering: "rgb(90, 90, 90)"
typography:
  display:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: "clamp(3.2rem, 8vw, 7.4rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.065em"
  section:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 4.2vw, 4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.78rem"
    fontWeight: 700
rounded:
  sm: "10px"
  md: "18px"
  lg: "30px"
  leaf: "10px 84px 10px 10px"
  phase: "50% 12px 50% 12px"
  pill: "999px"
spacing:
  sm: "12px"
  md: "24px"
  lg: "clamp(34px, 7vw, 110px)"
  section: "clamp(76px, 10vw, 140px)"
components:
  button-primary:
    backgroundColor: "{colors.limau}"
    textColor: "{colors.espresso}"
    rounded: "{rounded.pill}"
    minHeight: "48px"
    padding: "12px 23px"
  button-secondary:
    backgroundColor: "{colors.hijau-hutan}"
    textColor: "{colors.krem-lembut}"
    rounded: "{rounded.pill}"
    minHeight: "48px"
    padding: "11px 18px"
  nav-pill:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.teks-ink}"
    rounded: "{rounded.pill}"
    minHeight: "64px"
    padding: "8px 12px 8px 20px"
  card-process:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.teks-ink}"
    rounded: "{rounded.md}"
    minHeight: "210px"
    padding: "14px"
---

# Design System: KopiVision ID

## Overview

**Creative North Star: "Kebun Kopi yang Rapi dan Terukur"**

KopiVision ID menggabungkan fotografi kopi Nusantara dengan antarmuka analisis citra digital yang bersih dan mudah dipindai. Landing bergerak dari hero gelap menuju blok krem, hijau, dan espresso, lalu workspace `/deteksi` menampilkan kontrol analisis serta kanvas hasil.

- **Key Characteristics:**
  - Palet bertumpu pada espresso (`#271912`), krema (`#f5e6c8`), hijau hutan (`#214c35`), dan limau (`#d7e87a`).
- Plus Jakarta Sans dipakai untuk antarmuka, Georgia sebagai display editorial, dan JetBrains Mono untuk metrik numerik.
  - Geometri pil penuh pada navigasi dan tombol aksi, berpadu sudut daun asimetris pada kartu edukasi.
  - Kanvas segmentasi interaktif yang menyorot outline poligon buah kopi langsung di atas citra perbaikan, asli, maupun grayscale.

## Colors

Palet dirancang agar foto buah kopi mentah, kuning, merah, ungu gelap, dan kering tetap menonjol jelas di atas latar terang maupun gelap.

### Primary
  - **Hijau Hutan** (`#214c35`): Dipakai pada judul seksi, tombol sekunder (`Buka Kamera`, `SELENGKAPNYA`), dan garis aksen navigasi aktif.
  - **Limau** (`#d7e87a`): Dipakai untuk aksen kata kunci hero, tombol utama `Upload Foto`, dan ikon keunggulan.

### Secondary
- **Hijau** (`#3c7650`) & **Cokelat** (`#6b3e26`): Dipakai sebagai aksen foto, kartu edukasi, dan pita penutup seksi kelompok.

### Neutral
- **Krema** (`#f5e6c8`) dan **Krema Lembut** (`#fffaf0`): Latar kanvas utama halaman, kartu diagnosis, dan permukaan ruang kerja.
- **Putih Bersih** (`#ffffff`): Permukaan bilah navigasi mengambang dan kartu hasil deteksi.
- **Ink** (`#2c241e`) & **Muted** (`#75695d`): Warna isi paragraf dan label metrik.

### Named Rules
**The Maturity Color Fidelity Rule.** Lima warna kelas kematangan (`rgb(46, 204, 113)`, `rgb(241, 196, 15)`, `rgb(231, 76, 60)`, `rgb(142, 68, 173)`, `rgb(90, 90, 90)`) hanya dipakai pada poligon segmentasi dan lencana kategori agar pemetaan warna tidak rancu dengan warna tombol aksi.

## Typography

**Display Font:** Georgia (fallback Times New Roman)
**Body Font:** Plus Jakarta Sans (fallback sistem sans-serif)
**Mono Font:** JetBrains Mono (fallback monospace)

**Character:** Huruf geometris modern yang tetap ringkas pada label navigasi dan tabel perbandingan ruang warna.

### Hierarchy
- **Display** (Georgia, `clamp(3.2rem, 8vw, 7.4rem)`, `0.92`): Judul utama hero di atas foto kebun kopi gelap.
- **Section** (Georgia, `clamp(2.25rem, 4.2vw, 4rem)`, `1`): Judul seksi utama. Hero dan halaman deteksi memakai skala terpisah hingga `clamp(3rem, 7vw, 6.5rem)`.
- **Body** (`400`, `1rem`, `1.6`): Penjelasan ringkas karakter kopi, fase panen, dan isi modal.
- **Mono** (`700`, `0.78rem`): Nomor langkah, angka diagnosis, skor kepercayaan, dan rincian persentase piksel.

## Layout

Konten berpusat pada wadah maksimal `1160px` (`calc(100% - 48px)` pada desktop, `calc(100% - 32px)` pada layar sampai `760px`, dan `calc(100% - 28px)` sampai `480px`). Padding seksi memakai beberapa rentang `clamp`, dari `clamp(76px, 10vw, 128px)` pada fase hingga `clamp(76px, 11vw, 150px)` pada cerita. Workspace deteksi memakai `clamp(70px, 9vw, 116px) 0 100px`. Kisi fase dan proses berubah dari 2 kolom menjadi 1 kolom pada breakpoint `1000px`, sedangkan kisi anggota berubah dari 4 kolom menjadi 2 kolom pada breakpoint yang sama.

Breakpoint yang dipakai CSS adalah `1000px`, `760px`, dan `480px`. Pada `760px`, layout split cerita, penjelasan, hero deteksi, input, dan hasil berubah menjadi satu kolom. Pada `480px`, tombol aksi memenuhi lebar dan ukuran kartu proses serta tabel dipadatkan.

Setiap target tautan jangkar menerapkan `scroll-margin-top: 96px` agar bilah navigasi mengambang tidak menutupi judul seksi setelah pengguliran.

## Elevation & Depth

Permukaan datar berlapis warna dipadukan dengan bayangan lembut bernuansa espresso agar terasa ringan dan membumi.

### Shadow Vocabulary
- **Navigasi Mengambang** (`box-shadow: 0 14px 36px rgba(39, 25, 18, 0.18)`): Mengangkat pil navigasi dan kartu utama di atas latar.
- **Kartu Utama** (`box-shadow: 0 18px 48px rgba(39, 25, 18, 0.12)`): Memberi pemisahan halus pada kartu edukasi dan wadah hasil deteksi.
- **Panel Footer** (`background: rgba(255, 250, 240, 0.94)` dengan bayangan ke atas): Menjaga keterbacaan tautan footer di atas foto cabang kopi.

## Shapes

- **Pil Penuh (`999px`)**: Bilah navigasi, pil keunggulan hero, tombol aksi, dan lencana kelas kematangan.
- **Bingkai cerita (`10px 84px 10px 10px`)**: Foto cerita.
- **Bingkai hero deteksi (`12px 74px 12px 12px`)**: Preview hero dan input deteksi. Pada layar sampai `480px`, radius kanan atas menjadi `52px`.
- **Bingkai penjelasan (`12px 88px 12px 12px`)**: Foto pada seksi penjelasan deteksi.
- **Bingkai fase (`50% 12px 50% 12px`)**: Foto lima fase kematangan.

## Components

### Buttons
- **Shape:** Pil penuh (`999px`).
- **Primary:** Limau (`#d7e87a`) teks espresso (`#271912`), tinggi minimum `48px`, padding `12px 23px`.
- **Secondary:** Hijau hutan (`#214c35`) teks krema lembut (`#fffaf0`), tinggi minimum `48px`, padding `11px 18px`.

### Cards / Containers
- **Kartu proses:** Latar putih (`#ffffff`), border `1px`, radius `18px`, minimum tinggi `210px`, dan padding `14px`.
- **Kartu hasil:** Latar krema lembut (`#fffaf0`), radius `30px`, dan bayangan lembut.
- **Kartu anggota:** Latar hijau transparan, radius `18px`, ilustrasi vektor di atas identitas teks.

### Navigation
- **Style:** Pil putih mengambang tetap di atas (`top: 16px`), tinggi minimum `64px`, tautan aktif memakai hijau hutan (`#214c35`), dan beralih ke tombol menu di bawah `1000px`. Pada `760px`, nav mengecil menjadi `60px` dan jarak tepi menjadi `10px`.

## Do's and Don'ts

### Do:
- **Do** pertahankan latar krema lembut (`#fffaf0`) sebagai pengikat antar seksi agar transisi dari hero gelap ke area deteksi tetap menyatu.
- **Do** tampilkan angka kecerahan, kontras, ketajaman, dan persentase kelas menggunakan font monospace (`JetBrains Mono`) agar mudah dibandingkan per baris.

### Don't:
- **Don't** ubah warna poligon segmentasi atau lencana 5 kelas kematangan menjadi limau/hijau hutan tombol agar pembacaan kelas tidak tertukar.
- **Don't** sembunyikan judul seksi di balik bilah navigasi tetap dengan menghapus `scroll-margin-top`.
