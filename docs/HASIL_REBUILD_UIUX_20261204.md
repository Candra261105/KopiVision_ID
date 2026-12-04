# Rebuild UI KopiVision ID

Rebuild diarahkan ke situs live `apocalypsecoffee.com`: urutan bagian, tipografi kondensat + mono, krem/hitam/oranye, dan gerak scroll yang di-pin. Screenshot `Downloads/uiux/380–387` hanya dipakai sebagai rujukan awal KopiVision. Versi ini belum identik piksel dengan referensi.

## Struktur halaman

1. Hero krem: baris aksen oranye, judul kondensat hitam, dua CTA, kotak fakta "5 fase", lokasi, carousel foto PNG yang berganti sendiri tiap 5 detik dengan putaran 3D di lintasan melingkar. Dua foto tetangga tetap miring di belakang. Titik, keyboard, dan tombol Jeda tersedia. Hover dan fokus menahan autoplay secara terpisah. Label hiasan di atas judul dihapus, ornamen biji diturunkan agar tidak bertabrakan dengan teks.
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
| Unit frontend | 16 berkas, 47 tes lulus |
| Build produksi | `tsc --noEmit` dan `vite build` lulus |
| Viewport | 9 ukuran 320×568 s/d 1820×840, overflow horizontal 0 |
| Panggung pin fase | 714/791/663/579 px pada 1820×840, 1440×900, 1366×768, 1280×680; tidak melebihi layar dikurangi header |
| Deep-link `#fase-kopi` | Mendarat 108 px (header 109 px) pada 1440×900 |
| Deep-link lain | `#kelompok`, `#penjelasan-deteksi`, `#jenis-buah` mendarat tepat di bawah header, desktop dan 390×844 |
| Korsel hero | Berganti sendiri setelah 5 dtk tanpa klik: judul foto dan `src` berubah; berhenti saat hover/fokus |
| Format & gerak hero | `src` aktif berakhiran `.png`; lima foto menempati orbit berjari-jari 320 px dengan selisih sudut 72°. Sudut putaran kontinu, bukan reset saat 5→1. Kemiringan tetangga 40°, blur 4 px, transisi 0,9 dtk. Foto jauh transparan, tanpa transisi/autoplay pada reduced motion |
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
- Pada tahap pengujian, perubahan belum di-commit/push. Folder riset, referensi, dan dataset lain tidak dimasukkan dalam commit perapihan.

## Perapihan lanjutan 4 Desember

- Menu desktop: Beranda → Fase Kematangan → Cerita Kopi → Tentang Kami, sesuai urutan bagian. Deteksi tetap menjadi aksi terpisah.
- Titik carousel dan tombol menu memiliki target sentuh minimal 44×44 px. Titik dipindahkan ke bawah foto dan tetap tersedia di HP.
- Keterangan foto 12 px, deskripsi fase di HP 13 px, dan catatan cerita 12 px. Warna, foto asli, serta tipografi proyek dipertahankan, bukan diganti template baru.
- Regresi baru `tests/browser/verify_hero.py` diuji gagal sebelum perbaikan lalu lulus: fokus+pointer keluar, perubahan reduced motion saat halaman terbuka, target sentuh, dan keterangan foto. Putaran, wrap 5→1 dan klik berulang juga diperiksa.
- Foto hero dimuat `eager` agar foto berikutnya tidak kosong saat diputar. Konsekuensinya seluruh PNG hero 4,36 MB dimuat di awal. Tidak menambah dependensi.
- Bukti browser lokal: `%LOCALAPPDATA%\Temp\opencode\kv-polish-20261204`.
- Uji ulang build produksi melalui `vite preview` pada port 4175 juga lulus: 9 viewport overflow 0, deep-link fase 108,47 px, keyboard fase, fallback kamera, serta seluruh pemeriksaan `verify_hero.py`. Bukti produksi: `%LOCALAPPDATA%\Temp\opencode\kv-polish-produksi-20261204`. Ini preview lokal, bukan pembaruan GitHub Pages.
- Reviewer terpisah menemukan status fokus tersangkut saat tombol Jeda yang fokus dihapus oleh reduced motion. Tes reproduksi gagal dahulu lalu lulus setelah kontrol dipertahankan, diberi `aria-disabled`, dan kliknya dijaga saat gerak dikurangi.
- Cakupan minor yang ditunda: belum memeriksa semua frame wrap/klik cepat untuk kilatan sesaat. Hover tanpa fokus dan persistensi tombol Jeda/Putar belum diuji otomatis secara terpisah. Screenshot dan hasil akhir transisi sudah diperiksa.
- Pemindai Impeccable untuk file berubah menghasilkan `[]` (tidak ada temuan mekanis). Ini bukan penilaian kemiripan piksel atau jaminan aksesibilitas penuh.

### Bahasa pemrograman dan alat

| Bahasa/format | Pemakaian |
|---|---|
| TypeScript (`.ts`, `.tsx`) | Logika antarmuka dan komponen frontend |
| HTML melalui JSX/TSX | Struktur yang dirender ke browser, bukan bahasa pemrograman terpisah |
| CSS (`.css`) | Layout, warna, tipografi, responsivitas, dan transisi |
| Python (`.py`) | Backend, analisis citra, dan pengujian browser |

React adalah library antarmuka, GSAP adalah library animasi, FastAPI adalah framework backend. Vite menangani server pengembangan dan build. TypeScript dikompilasi menjadi JavaScript untuk dijalankan browser. Backend Python tidak diubah dalam perapihan ini.

### Keputusan pelaksanaan
- Memakai checkout yang sama pada cabang baru `polish/carousel-20261204`, bukan worktree terpisah, untuk mempertahankan perubahan sebelumnya dan server aktif. Konsekuensi: proses lokal lain masih dapat menyentuh folder yang sama.
- Pencatatan kemajuan memakai Markdown dan perintah PowerShell, bukan skrip POSIX. Konsekuensi: status langkah diperbarui manual.
- Desain dan carousel yang disetujui pengguna didahulukan daripada generator situs baru dari skill desain. Konsekuensi: pemeriksaan memakai komponen dan pengujian proyek yang ada, bukan mengganti dengan template skill.
- Reviewer memakai model bawaan karena pengguna tidak meminta model tertentu. Tidak ada pemilihan atau klaim model reviewer paling mampu.

## Perbaikan judul fase dan bacaan Arabika

- Penyebab judul terlihat di tengah pada GitHub Pages: `.kepala-fase` mewarisi `max-width: 780px` dari CSS lama, sementara wadah memakai margin otomatis. Di publik, tepi kiri 330 px pada layar 1440 px, bukan 64,8 px seperti hero. Override lokal `max-width: none` dipertahankan dan diperjelas cakupannya pada halaman beranda, dengan rata kiri.
- Jendela Arabika bukan kosong. Teks mewarisi warna krem `rgb(243,237,222)` di atas latar krem `rgb(240,237,232)`, rasio kontras sekitar 1:1. Warna teks dan latar kini ditentukan langsung pada modal, menghasilkan kontras badan teks 16,59:1.
- Isi Arabika diperbarui: asal Ethiopia, perpindahan awal ke Yaman, keragaman varietas, serta batasan pembacaan KopiVision. Sumber: [World Coffee Research](https://varieties.worldcoffeeresearch.org/arabica), diakses 4 Desember 2026. Tautan panduan tersedia di akhir jendela, membuka tab baru dengan `noopener noreferrer`.
- `tests/browser/verify_arabika.py`: RED pada kontras 1:1 sebelum perbaikan, lalu GREEN pada 1440×900, 768×1024 dan 390×844. Menguji perataan terhadap hero, kontras ≥4,5:1, sumber, tidak overflow di dalam dialog, Escape, serta pengembalian fokus.
- Unit frontend 47/47 dan build TypeScript/Vite lulus. Bukti: `%LOCALAPPDATA%\Temp\opencode\kv-arabika-20261204`.
- Pada tahap pengujian perbaikan ini masih lokal. GitHub Pages menerima perbaikan setelah commit dipush dan workflow deploy berhasil.

## Paket GitHub dan ZIP

Pengguna menyetujui push serta pembuatan ZIP pada 4 Desember 2026. ZIP dibuat dengan `git archive` dari commit rilis yang dipush, sehingga isi paket sama dengan berkas terlacak di GitHub. Source frontend/backend, aset, serta model dan data yang sudah terlacak ikut disertakan. Virtualenv, node_modules, cache, referensi, dan hasil riset yang tidak terlacak tidak disertakan. Dependensi perlu dipasang kembali setelah ekstraksi mengikuti README.
