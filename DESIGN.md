---
name: KopiVision ID
description: Aplikasi pengolahan citra digital untuk segmentasi dan klasifikasi kematangan buah kopi berbasis YOLO26n-seg, OpenCV, dan ruang warna RGB/HSV/CIELAB.
colors:
  ink: "#171310"
  paper: "#f7f1e4"
  cream: "#efe4cf"
  orange: "#cf5a24"
  orange-terang: "#ef7a3f"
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
    fontFamily: "\"Bebas Neue\", \"Arial Narrow\", Impact, sans-serif"
    fontSize: "clamp(4.3rem, 8.6vw, 9.2rem)"
    fontWeight: 400
    lineHeight: 0.8
    letterSpacing: "0.005em"
  editorial:
    fontFamily: "\"Instrument Serif\", Georgia, \"Times New Roman\", serif"
    fontSize: "0.58em"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.03em"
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
  editorial: "0"
  pill: "999px"
  dot: "50%"
  hero-photo: "0"
spacing:
  container: "min(1440px, calc(100% - clamp(32px, 7vw, 112px)))"
  section: "clamp(76px, 10vw, 150px)"
  gap: "clamp(24px, 4vw, 66px)"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "#fff7ea"
    rounded: "{rounded.editorial}"
    minHeight: "52px"
    padding: "14px 24px"
  nav-bar:
    backgroundColor: "rgba(247, 241, 228, 0.93)"
    textColor: "{colors.ink}"
    minHeight: "72px"
    borderBottom: "1px solid rgba(23, 19, 16, 0.16)"
  report-panel:
    backgroundColor: "rgba(23, 19, 16, 0.92)"
    textColor: "{colors.paper}"
    rounded: "{rounded.editorial}"
    padding: "16px"
  process-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.editorial}"
---

# Design System: KopiVision ID

## Overview

Landing KopiVision ID memakai ritme editorial foto: poster padat, garis tipis, kertas krem, dan blok warna espresso. Foto lapangan menjadi bahan utama, bukan ilustrasi vektor. Halaman deteksi tetap menjadi ruang kerja terpisah dengan tabel, kanvas, dan panel hasil.

- **Key Characteristics:**
  - Palet kertas `#f7f1e4` dan tinta `#171310`, dengan oranye `#cf5a24` sebagai aksen aksi.
  - Bebas Neue untuk headline poster, Instrument Serif miring untuk baris pembuka, Manrope untuk isi, DM Mono untuk label dan angka.
  - Permukaan hampir seluruhnya siku. Hanya tombol pil dan titik status yang membulat.
  - Foto asli dari `frontend/public/media/` dengan atribusi di footer, tanpa aset dari situs referensi.
  - Landing tidak menampilkan upload, confidence, diagnosis, atau persentase rekaan.

## Colors

- **Paper** (`#f7f1e4`): latar utama landing dan bilah navigasi.
- **Ink** (`#171310`): teks judul, pita pengumuman, dan panel laporan.
- **Orange** (`#cf5a24`): kata kunci script, label seksi, tombol utama, dan garis aksen.
- **Cream** (`#efe4cf`): latar kartu proses dan bidang foto.
- **Green** (`#20382a`): seksi anggota dan blok gelap pendukung.
- **Sage** (`#dfe3c8`): bidang fase kematangan dan aksen lembut.

**The Maturity Color Fidelity Rule.** Lima warna kelas kematangan hanya dipakai pada outline segmentasi dan lencana kelas. Warna tombol dan aksen tidak boleh memakai palet kelas agar pemetaan warna tidak rancu.

## Typography

- **Poster** (Bebas Neue, `clamp(4.3rem, 8.6vw, 9.2rem)`, `0.8`): hero dan judul seksi besar. Huruf kapital, rapat, tanpa bold tambahan.
- **Editorial** (Instrument Serif italic, `0.58em` dari ukuran poster): baris pembuka hero seperti "Baca buahnya."
- **Body** (Manrope, `1rem`, `1.7`): paragraf dan deskripsi kartu.
- **Mono** (DM Mono, `0.66–0.72rem`, `0.09em`): label seksi bernomor, navigasi, tombol, kode fase, dan metrik.

## Layout

Urutan landing: pita pengumuman, header, hero, manifesto, proses, showcase deteksi, cerita kopi, fase kematangan, anggota, footer.

Wadah landing `min(1440px, calc(100% - clamp(32px, 7vw, 112px)))`. Hero memakai kisi dua kolom dengan kolase tiga foto, panel laporan gelap, dan pita marquee di bawahnya. Proses memakai track horizontal dengan scroll snap. Showcase memakai foto contoh dan panel laporan statis. Fase memakai mosaik kartu dengan bingkai foto persegi. Anggota memakai kisi 4 kolom berisi foto suasana kebun, bukan potret anggota.

Breakpoint: `1000px` (nav desktop disembunyikan, kisi menyempit), `760px` (satu kolom untuk hero, showcase, cerita, fase, anggota), `480px` (padding tepi dan skala judul dipadatkan). Semua seksi memakai `scroll-margin-top: 120px`.

## Elevation & Depth

- **Kolase hero** (`0 32px 70px rgba(23, 19, 16, 0.26)`): foto depan mengambang di atas kertas.
- **Panel laporan** (`0 22px 50px rgba(23, 19, 16, 0.3)`): panel gelap di atas kolase.
- **Menu mobile** (`0 20px 40px rgba(23, 19, 16, 0.14)`): panel menu saat dibuka.

## Shapes

- **Siku editorial**: foto, kartu, tombol utama, dan panel memakai radius `0`.
- **Pil** (`999px`): hanya CTA navigasi kecil dan lencana.
- **Titik status** (`50%`): penanda eyebrow hero.
- **Garis tipis** (`1px solid rgba(23, 19, 16, 0.16)`): pemisah seksi dan bingkai foto.

## Components

### Navigation

Bilah penuh selebar layar, menempel di atas, latar paper transparan dengan blur. Kiri logo, tengah lima tautan bernomor mono, kanan tombol oranye "Deteksi Buah". Di bawah `1000px` tautan berubah menjadi tombol menu.

### Buttons

- **Primary:** oranye `#cf5a24`, teks `#fff7ea`, siku, tinggi minimum `52px`, mono uppercase.
- **Secondary:** tautan teks bergaris bawah tipis dengan panah `↗`.

### Cards

- **Proses:** foto 4:3, nomor besar di sudut, latar cream, tanpa bayangan.
- **Fase:** foto persegi dengan bingkai tipis, nomor fase mono, teks di bawah.
- **Anggota:** foto 3:4, pil identitas di bawah, latar hijau seksi.

### Segmentation Overlay

Polygon transparan menjadi area klik penuh. Outline memakai `vector-effect: non-scaling-stroke`. Nomor buah diletakkan di centroid. Fokus keyboard memakai outline yang sama, tanpa kotak pembatas.

## Motion

GSAP dengan `gsap.context()`: entrance hero, parallax kolase, reveal manifesto/proses/showcase/fase/anggota/footer, dan marquee CSS. Semua animasi dikembalikan lewat `context.revert()`. `prefers-reduced-motion` mematikan entrance dan parallax, menyisakan konten pada posisi akhir.

## Do's and Don'ts

### Do

- Pakai foto asli dan cantumkan atribusi di `/media/ATTRIBUTION.md`.
- Pertahankan label seksi bernomor dan garis tipis sebagai ritme halaman.
- Tampilkan metrik hanya di halaman deteksi, bukan di landing.

### Don't

- Jangan menampilkan upload, confidence, diagnosis, atau akurasi rekaan di landing.
- Jangan mengubah warna outline kelas menjadi oranye atau limau.
- Jangan menambahkan sudut membulat pada foto dan kartu editorial.
