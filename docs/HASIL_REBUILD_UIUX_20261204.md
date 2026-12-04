# Rebuild UI KopiVision ID

Rebuild diarahkan ke situs live `apocalypsecoffee.com`: urutan bagian, tipografi kondensat + mono, krem/hitam/oranye, dan gerak scroll yang di-pin. Screenshot `Downloads/uiux/380–387` hanya dipakai sebagai rujukan awal KopiVision. Versi ini belum identik piksel dengan referensi.

## Struktur halaman

1. Hero krem: label kecil, baris aksen oranye, judul kondensat hitam, dua CTA, kotak fakta "5 fase", lokasi, carousel foto PNG yang berganti sendiri tiap 5 detik dengan putaran 3D: foto masuk dari sisi kanan/kiri sambil berotasi Y, foto lama berputar keluar ke sisi sebaliknya, dan dua foto tetangga tetap miring di belakang (titik + keyboard, berhenti saat hover/fokus), ornamen biji bergerak, dan tepi gelombang ke bagian gelap.
2. Manifesto gelap: reveal kata per kata saat di-pin, kata kunci disorot oranye, kata yang dibuang dicoret.
3. Fase kematangan: track horizontal 6 kartu (5 fase + laporan) yang di-pin di desktop. Kartu berisi foto, pil status, nomor `01 / 06`, judul, deskripsi mono, dan tautan.
4. Showcase deteksi: salinan hasil (kontur, tiga ruang warna, fase) + panel pratinjau + CTA studio.
5. Cerita kopi: dua kolom catatan yang bergulir pelan.
6. Anggota: bagian oranye berisi 4 kartu anggota yang terlihat langsung (foto, nama, NPM) tanpa toggle `<details>`, plus teks raksasa "ANGGOTA" yang bergeser halus.
7. Penutup: hanya bar hak cipta. Blok "Mulai dari sini", dua kartu studio/fase, empat kartu spesifikasi, tautan informasi, dan baris atribusi dihapus atas permintaan.

Tidak ada bagian ulasan/rating karangan, tidak ada `Contoh [1-4]`, tidak ada input unggah di landing.

## Aset

- Foto tetap memakai foto kopi asli yang sudah ada di `frontend/public/media/`, bukan ilustrasi kode.
- Lima foto carousel hero (`hero-1/3/4/6/8`) kini PNG lossless hasil konversi dari JPG yang sama, tanpa ubah piksel. Total 4,36 MB (sebelumnya 0,62 MB sebagai JPG), jadi beban awal bertambah; hero-2/5/7 tetap JPG untuk pemakaian lain.
- Tambahan sesi ini: 4 potret placeholder `/media/anggota/anggota-1..4.jpg` (Unsplash, bukan foto anggota sebenarnya) dan font aksen `Permanent Marker` WOFF2 lokal.
- Font lain: Bebas Neue, Manrope, DM Mono (lokal).
- Lisensi foto mengikuti `frontend/public/media/ATTRIBUTION.md`. Beberapa foto berlisensi nonkomersial/ND; tidak ada klaim izin komersial baru.

## Arsitektur gerak

GSAP + ScrollTrigger di atas native scroll. Lenis tidak dipakai. Tidak ada state React per frame.

- Entrance hero dan scrub ornamen/biji.
- Manifesto di-pin; kata bertambah opasitas mengikuti progres.
- Track fase di-pin dengan jarak gulir = lebar track dikurangi viewport. Klik/fokus kartu menyelaraskan gulir vertikal, bukan scroll horizontal liar. Tinggi kartu fase 44svh (300–430 px) agar proporsinya mendekati referensi dan tetap utuh di layar 680 px.
- Pin hanya aktif pada lebar ≥1000px dan tinggi ≥680px serta `prefers-reduced-motion: no-preference`. Layar kecil/pendek memakai gulir horizontal native.
- Offset pin memakai tinggi header yang diukur saat refresh, bukan angka hard-code.
- Inisialisasi menunggu font dan decode foto hero saja. Gambar fase yang `lazy` tidak lagi menahan inisialisasi (penyebab pin tidak aktif pada percobaan pertama).
- Reduced motion meniadakan pin/parallax dan memastikan seluruh kata tetap terbaca.
- Anggota memakai grid statis; tidak ada pin yang memotong kartu.

## Bukti verifikasi

| Pemeriksaan | Hasil |
|---|---|
| Unit frontend | 17 berkas, 48 tes lulus |
| Build produksi | `tsc --noEmit` dan `vite build` lulus |
| Viewport | 9 ukuran 320×568 s/d 1820×840, overflow horizontal 0 |
| Panggung pin fase | 714/791/663/579 px pada 1820×840, 1440×900, 1366×768, 1280×680; tidak melebihi layar dikurangi header |
| Deep-link `#fase-kopi` | Mendarat 108 px (header 109 px) pada 1440×900 |
| Deep-link lain | `#kelompok`, `#penjelasan-deteksi`, `#jenis-buah` mendarat tepat di bawah header, desktop dan 390×844 |
| Korsel hero | Berganti sendiri setelah 5 dtk tanpa klik: judul foto dan `src` berubah; berhenti saat hover/fokus |
| Format & gerak hero | `src` aktif berakhiran `.png`; lima foto dirender sebagai kartu 3D dengan `rotateY` bertingkat; foto masuk/keluar bergerak `translateX` 54% + rotasi 38° + skala 0,8 selama 0,9 dtk; tetangga tetap miring di belakang (`blur(1.5px)`, opasitas 0,72); kartu ±2 transparan; tanpa animasi saat `prefers-reduced-motion` |
| Titik & keyboard | Klik titik kembali ke foto 01; Arrow kanan/kiri tetap menggeser |
| Ornamen biji | Animasi `running` tanpa toggle jeda |
| Kartu anggota | 4 kartu, tinggi > 200 px, tanpa elemen `<details>` |
| Footer | Hanya bar hak cipta; atribusi, `kartu-mulai`, `kartu-spesifikasi`, dan tautan info tidak ada |
| Keyboard fase | Tab sampai "Kering / Cacat" tetap terlihat, progres `05 / 06` |
| Reduced motion | Tidak ada `.pin-spacer`, opasitas kata 1 |
| Kamera ditolak | Pesan pemulihan + "Pilih Foto dari Perangkat" berfungsi |
| Studio `/deteksi` | Input unggah ada, RGB/HSV/CIELAB tampil |
| Tata letak hasil | Kanvas berbingkai + panel buah berdampingan pada ≥1180 px; sebaran fase (5 sel) dan daftar objek (2 kolom) selebar panel di bawahnya |
| Tanpa ruang kosong | 1440/1366: tinggi kanvas dan panel sama persis; 1280: selisih 49 px diserap bingkai kanvas, bukan area kosong halaman |
| Layar sempit | <1180 px satu kolom: kanvas, panel buah, sebaran (2 sel/baris di ponsel), lalu daftar tanpa header ganda |
| Interaksi baru | Klik baris #5 dan poligon #7 mengganti panel ke buah tersebut; komposisi piksel ikut berubah |
| Console browser | Tidak ada page error pada skenario uji |
| Deploy GitHub Pages | `https://candra261105.github.io/KopiVision_ID/` status 200; hero PNG termuat (600 px); klik "Mulai Deteksi" membuka `/KopiVision_ID/deteksi`; deep link memakai `404.html` dan tetap merender; route asing kembali ke beranda |

Deploy statis memakai `.github/workflows/deploy-pages.yml` (tes, build dengan base `/KopiVision_ID/`, lalu publish `frontend/dist`). Backend FastAPI tidak ikut ter-deploy, jadi unggah foto dan kamera di situs publik belum berfungsi sampai backend dipisah.

Pemeriksaan manual dengan Playwright/Opera headless pada 1440×900 dan 390×844. Tangkapan layar tersimpan di `C:\Users\dragon\AppData\Local\Temp\opencode\kv-rebuild-20261204`.

Regresi browser ada di `tests/browser/verify_landing.py`:

```powershell
.\.venv\Scripts\python.exe tests/browser/verify_landing.py
```

## Batas verifikasi

- Nama dan NPM sudah diisi (Candra Prayoga 1062309, Giovani Siburian 1062315, Monika 1062320, Igus Wiyandi 1062211). Kolom peran dihapus. Potret masih stok Unsplash, bukan foto kelompok.
- Belum diuji di perangkat iOS/Android fisik; kamera fisik tidak diuji pada sesi ini.
- Tidak ada jaminan kesamaan piksel, 60 FPS, atau skor Core Web Vitals.
- Backend, bobot model, dan `KanvasSegmentasi.tsx` tidak diubah. Kontur interior, sinkron tabel, RGB/HSV/CIELAB, mode denoise, dan fallback kamera tetap seperti sebelumnya.
- Perubahan belum di-commit/push. Folder riset, referensi, dan dataset lain tidak dimasukkan.
