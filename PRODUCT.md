# Product: KopiVision ID

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Petani kopi, penguji mutu panen, mahasiswa/peneliti mata kuliah Pengolahan Citra (PCT), dan pengguna umum yang ingin memeriksa tingkat kematangan buah kopi dari foto cabang atau kamera langsung.

## Product Purpose

KopiVision ID mendeteksi buah kopi pada gambar menggunakan model segmentasi instance YOLO26n-seg (`best.pt`) lalu menentukan tingkat kematangan tiap buah menjadi 5 kelas (`unripe`, `semi_ripe`, `ripe`, `overripe`, `dry`) melalui perbaikan citra adaptif berbasis grayscale dan perbandingan tiga ruang warna (RGB, HSV, CIELAB).

## Positioning

Menggabungkan segmentasi poligon per buah (1 kelas `kopi`) dengan analisis warna terukur di 3 ruang warna sekaligus dan pemeriksaan kondisi fisik objek (menyentuh tepi, objek kecil, objek berdekatan) agar pengguna melihat alasan klasifikasi serta kapan buah perlu verifikasi lanjutan.

## Operating Context

- Berjalan lokal pada Windows (FastAPI + Python `.venv` CPU + React/Vite frontend) dengan input foto unggahan maupun tangkapan kamera langsung di browser.
- Seluruh logika klasifikasi mengikuti notebook pelatihan `PROGRES PROYEK PCT/coffee_fruit_ripeness.ipynb` tanpa mengubah bobot atau rumus keputusan.

## Capabilities and Constraints

- Model terlatih: `yolo26n_seg_640px/weights/best.pt` (1 kelas `kopi`, `imgsz=640`, `conf=0.45`, test Box/Mask mAP50 `0.956`/`0.956`).
- Tahap perbaikan citra: `Median Filter (3x3)` / `Gaussian`, diagnosis grayscale (`brightness`, `contrast`, `sharpness`), koreksi `Gamma`, `CLAHE`, dan `Sharpen`.
- 5 kelas kematangan: `unripe` (Mentah), `semi_ripe` (Setengah Matang), `ripe` (Matang), `overripe` (Lewat Matang), dan `dry` (Kering / Cacat).
- Daftar anggota kelompok pada tampilan awal masih menggunakan placeholder `NAMA` / `NPM` yang siap diisi pemilik proyek.

## Brand Commitments

- Merek antarmuka: `KopiVision ID`, mengikuti komposisi screenshot `Downloads/uiux`: poster kapital, fotografi kopi, navigasi sticky, palet paper-hitam-oranye, dan workspace gelap terpisah di `/deteksi`.
- Penamaan di seluruh kode sumber (komponen, fungsi, kelas CSS, variabel, skema) menggunakan Bahasa Indonesia yang umum, ringkas, dan mudah dibaca.

## Evidence on Hand

- `PROGRES PROYEK PCT.zip` berisi `coffee_fruit_ripeness.ipynb`, `runs/segment/coffee_seg/yolo26n_seg_640px/weights/best.pt`, `coffee_fruit_dataset/`, dan `ui_ux_design/1.jpg`–`6.jpg`.
- `backend` memiliki `.venv` Python dengan `ultralytics`, `opencv-python` (`cv2`), `torch`, dan `fastapi` terpasang dan teruji memuat `best.pt`.

## Product Principles

1. Hasil deteksi dan angka metrik pada web harus sama persis dengan output notebook `PROGRES PROYEK PCT`.
2. Landing menjelaskan proses sebelum mengarahkan pengguna ke workspace `/deteksi`, sedangkan pipeline backend dan format respons tetap sama.
3. Kode dibuat ringkas, berbahasa Indonesia yang alami, mudah dipelihara, dan bebas abstraksi berlebihan.
4. Gerak scroll memakai native scroll yang ringan; micro-parallax hanya dipakai tipis pada latar Hero dan menghormati `prefers-reduced-motion`.
