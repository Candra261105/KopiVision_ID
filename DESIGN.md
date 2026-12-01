---
name: FRUITSCAN
description: Aplikasi pengolahan citra digital untuk deteksi segmentasi dan klasifikasi kematangan buah kopi berbasis YOLO26n-seg, OpenCV grayscale, dan ruang warna RGB/HSV/CIELAB.
colors:
  krem-hijau: "#ebf4d7"
  hijau-tua: "#1b5e27"
  hijau-limau: "#74ce20"
  hijau-zaitun: "#5f7d2c"
  kartu-anggota: "#b5ce74"
  putih: "#ffffff"
  teks-gelap: "#1a2e19"
  teks-sekunder: "#3c5439"
  kelas-mentah: "rgb(46, 204, 113)"
  kelas-setengah-matang: "rgb(241, 196, 15)"
  kelas-matang: "rgb(231, 76, 60)"
  kelas-lewat-matang: "rgb(142, 68, 173)"
  kelas-kering: "rgb(90, 90, 90)"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(2.4rem, 5.2vw, 4.3rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(1.9rem, 3.2vw, 2.55rem)"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Plus Jakarta Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.92rem"
    fontWeight: 600
rounded:
  sm: "14px"
  md: "24px"
  lg: "36px"
  leaf: "10px 72px 10px 72px"
  arabika: "8px 112px 8px 8px"
  pill: "999px"
spacing:
  sm: "12px"
  md: "24px"
  lg: "44px"
  section: "84px"
components:
  button-primary:
    backgroundColor: "{colors.hijau-limau}"
    textColor: "{colors.putih}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
  button-secondary:
    backgroundColor: "{colors.hijau-tua}"
    textColor: "{colors.putih}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
  nav-pill:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.teks-gelap}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  card-arabika:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.hijau-tua}"
    rounded: "{rounded.arabika}"
    padding: "28px"
---

# Design System: FRUITSCAN

## Overview

**Creative North Star: "Kebun Kopi yang Rapi dan Terukur"**

FRUITSCAN menggabungkan kesegaran visual kebun kopi Nusantara dengan antarmuka analisis citra digital yang bersih dan mudah dipindai. Permukaan halaman bergerak dari foto beranda gelap kontras tinggi menuju kanvas krem kehijauan yang menenangkan mata, diselingi kontainer putih membulat asimetris seperti bentuk daun kopi.

- **Key Characteristics:**
  - Palet organik bertumpu pada krem kehijauan (`#ebf4d7`), hijau tua (`#1b5e27`), dan hijau limau (`#74ce20`).
  - Tipografi tunggal Plus Jakarta Sans yang tegas untuk judul dan ramah untuk paragraf, didampingi JetBrains Mono untuk metrik numerik.
  - Geometri pil penuh pada navigasi dan tombol aksi, berpadu sudut daun asimetris pada kartu edukasi.
  - Kanvas segmentasi interaktif yang menyorot poligon buah kopi langsung di atas citra perbaikan, asli, maupun grayscale.

## Colors

Palet dirancang agar foto buah kopi mentah, kuning, merah, ungu gelap, dan kering tetap menonjol jelas di atas latar terang maupun gelap.

### Primary
- **Hijau Tua** (`#1b5e27`): Dipakai pada judul seksi, tombol sekunder (`Buka Kamera`, `SELENGKAPNYA`), garis aksen navigasi aktif, dan pita bawah seksi deteksi.
- **Hijau Limau** (`#74ce20`): Dipakai untuk aksen kata kunci hero (`BUAH ANDA`), tombol utama `Upload Foto`, dan ikon keunggulan.

### Secondary
- **Hijau Zaitun** (`#5f7d2c`) & **Hijau Anggota** (`#b5ce74`): Dipakai pada kartu anggota kelompok dan pita penutup seksi kelompok.

### Neutral
- **Krem Hijau** (`#ebf4d7`): Latar kanvas utama halaman serta kartu diagnosis citra.
- **Putih Bersih** (`#ffffff`): Permukaan bilah navigasi mengambang, kartu Kopi Arabika, wadah 5 fase kematangan, dan ruang kerja hasil deteksi.
- **Teks Gelap** (`#1a2e19`) & **Teks Sekunder** (`#3c5439`): Kontras tinggi untuk isi paragraf dan label metrik.

### Named Rules
**The Maturity Color Fidelity Rule.** Lima warna kelas kematangan (`rgb(46, 204, 113)`, `rgb(241, 196, 15)`, `rgb(231, 76, 60)`, `rgb(142, 68, 173)`, `rgb(90, 90, 90)`) hanya dipakai pada poligon segmentasi dan lencana kategori agar pemetaan warna tidak rancu dengan warna tombol aksi.

## Typography

**Display & Body Font:** Plus Jakarta Sans (fallback sistem sans-serif)
**Mono Font:** JetBrains Mono (fallback monospace)

**Character:** Huruf geometris modern yang tetap ringkas pada label navigasi dan tabel perbandingan ruang warna.

### Hierarchy
- **Display** (`800`, `clamp(2.4rem, 5.2vw, 4.3rem)`, `1.12`): Judul utama hero di atas foto kebun kopi gelap.
- **Headline** (`800`, `clamp(1.9rem, 3.2vw, 2.55rem)`, `1.2`): Judul tiap seksi halaman (`Kopi Arabika`, `5 Fase Kematangan Kopi`, `Anggota Kelompok`).
- **Body** (`400–600`, `1rem`, `1.55`): Penjelasan ringkas karakter kopi, fase panen, dan isi modal.
- **Mono** (`600`, `0.92rem`): Angka kecerahan, kontras, ketajaman, skor kepercayaan, dan rincian persentase piksel.

## Layout

Konten berpusat pada wadah maksimal `1160px` (`calc(100% - 48px)` pada desktop, `calc(100% - 32px)` pada ponsel), dengan jarak vertikal antar seksi `84px`. Seksi `5 Fase Kematangan Kopi` memakai kisi 2 kolom yang beralih ke 1 kolom di bawah `960px`. Seksi `Anggota Kelompok` memakai 4 kolom yang beralih ke 2 kolom di bawah `960px` dan 1 kolom di bawah `640px`.

Setiap target tautan jangkar menerapkan `scroll-margin-top: 96px` agar bilah navigasi mengambang tidak menutupi judul seksi setelah pengguliran.

## Elevation & Depth

Permukaan datar berlapis warna dipadukan dengan bayangan lembut berwarna hijau gelap agar terasa ringan dan membumi.

### Shadow Vocabulary
- **Navigasi Mengambang** (`box-shadow: 0 10px 30px rgba(17, 41, 18, 0.15)`): Mengangkat pil navigasi di atas foto hero.
- **Kartu Utama** (`box-shadow: 0 14px 36px rgba(27, 94, 39, 0.08)`): Memberi pemisahan halus pada kartu Arabika dan wadah hasil deteksi.
- **Panel Kaca Footer** (`backdrop-filter: blur(12px)` dengan latar `rgba(242, 246, 236, 0.88)`): Menjaga keterbacaan tautan footer di atas foto cabang kopi.

## Shapes

- **Pil Penuh (`999px`)**: Bilah navigasi, pil keunggulan hero, tombol aksi, dan lencana kelas kematangan.
- **Sudut Daun (`10px 72px 10px 72px`)**: Bingkai foto 5 fase kematangan kopi.
- **Lengkung Asimetris (`8px 112px 8px 8px`)**: Kartu Kopi Arabika dan lengkungan atas `64px 64px 0 0` pada seksi 5 fase.

## Components

### Buttons
- **Shape:** Pil penuh (`999px`).
- **Primary:** Hijau limau (`#74ce20`) teks putih (`#ffffff`), padding `14px 26px`, untuk aksi unggah foto atau ambil gambar kamera.
- **Secondary:** Hijau tua (`#1b5e27`) teks putih (`#ffffff`), untuk `Buka Kamera` dan `SELENGKAPNYA`.

### Cards / Containers
- **Kartu Arabika:** Latar putih (`#ffffff`), sudut `8px 112px 8px 8px`, kisi 2 kolom foto dan ringkasan.
- **Kartu Anggota:** Latar hijau lembut (`#b5ce74`), radius `36px`, ilustrasi vektor langit-bukit di atas pil identitas putih.

### Navigation
- **Style:** Pil putih mengambang tetap di atas (`top: 20px`), tautan aktif berlatar krem hijau (`#ebf4d7`) dengan garis bawah hijau tua (`#1b5e27`), beralih ke tombol menu di bawah `960px`.

## Do's and Don'ts

### Do:
- **Do** pertahankan latar krem hijau (`#ebf4d7`) sebagai pengikat antar seksi agar transisi dari hero gelap ke area deteksi tetap menyatu.
- **Do** tampilkan angka kecerahan, kontras, ketajaman, dan persentase kelas menggunakan font monospace (`JetBrains Mono`) agar mudah dibandingkan per baris.

### Don't:
- **Don't** ubah warna poligon segmentasi atau lencana 5 kelas kematangan menjadi hijau limau/hijau tua tombol agar pembacaan kelas tidak tertukar.
- **Don't** sembunyikan judul seksi di balik bilah navigasi tetap dengan menghapus `scroll-margin-top`.
