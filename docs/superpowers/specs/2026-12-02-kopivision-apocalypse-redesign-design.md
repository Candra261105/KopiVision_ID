# Desain Redesign KopiVision ID bergaya Coffee Brand Editorial

Tanggal: 2 Desember 2026  
Status: Menunggu persetujuan pengguna

## 1. Intent

Mengubah tampilan frontend dari landing page tugas PCT menjadi situs produk kopi digital yang lebih dekat dengan ritme editorial `apocalypsecoffee.com`, tanpa menyalin kode, merek, tulisan, logo, atau aset situs tersebut.

Nama yang tampil di antarmuka ditetapkan menjadi **KopiVision ID**, mengikuti nama repo `KopiVision_ID`. Pipeline deteksi backend yang sudah selesai tetap menjadi sumber hasil analisis.

## 2. Sasaran

- Membuat halaman utama yang terasa seperti brand kopi: hero foto asli, tipografi besar, blok cerita, fase kematangan, CTA, dan footer yang jelas.
- Memindahkan alat deteksi dari landing page ke route terpisah: `/deteksi`.
- Menjadikan blok deteksi di halaman utama sebagai penjelasan visual, bukan form deteksi yang langsung tampil.
- Menggunakan fotografi kopi/ceri kopi asli dari aset lokal `frontend/public/media/`, bukan gambar hasil CSS, ilustrasi sintetis, atau hotlink eksternal.
- Menjaga identitas proyek: deteksi buah kopi, 5 fase kematangan, perbaikan citra OpenCV, serta pembacaan RGB, HSV, dan CIELAB.
- Membuat gerak yang terasa hidup melalui JavaScript animation dengan GSAP dan ScrollTrigger, tetap ringan dan menghormati `prefers-reduced-motion`.
- Menghilangkan seluruh label pengguna seperti `Contoh 1`, `Contoh 2`, `Contoh 3`, dan `Contoh 4` dari UI.
- Menghapus kotak/nomor penanda pada kanvas hasil. Pemilihan objek hanya menampilkan outline poligon yang mengikuti bentuk buah.

## 3. Bukan sasaran

- Tidak mengubah model `YOLO26n-seg`, aturan klasifikasi, preprocessing, endpoint FastAPI, atau format respons backend.
- Tidak membuat klaim akurasi baru dan tidak menampilkan hasil deteksi palsu sebagai hasil model.
- Tidak menyalin struktur kode, efek khas, logo, copywriting, atau foto dari `apocalypsecoffee.com`.
- Tidak menambahkan checkout, akun, katalog penjualan, atau integrasi pihak ketiga yang tidak ada di proyek.
- Tidak memakai generator gambar atau ilustrasi pengganti ketika foto lokal yang sesuai sudah tersedia.

## 4. Pendekatan yang dipertimbangkan

### A. Dua route dengan landing editorial dan halaman alat deteksi terpisah, dipilih

`/` menjadi halaman pengenalan KopiVision ID. `/deteksi` menjadi workspace analisis. Navigasi memakai History API agar ringan dan tetap mendukung Back/Forward. GSAP + ScrollTrigger mengatur entrance, ticker, dan panel cerita.

**Alasan dipilih:** paling sesuai dengan permintaan halaman deteksi terpisah, screenshot acuan, dan kebutuhan mempertahankan fungsi upload/kamera tanpa membuat landing terasa seperti dashboard.

### B. Satu landing panjang dengan deteksi sebagai modal

Lebih cepat dibuat, tetapi URL tidak jelas, tombol Back tidak natural, dan alat deteksi tetap terasa sebagai bagian dari landing. Ditolak karena pengguna meminta halaman berbeda.

### C. Dua route tanpa library animasi

Bisa memakai CSS dan IntersectionObserver saja, tetapi tidak cukup untuk perpindahan panel dan ritme gerak yang diminta. Ditolak karena pengguna secara eksplisit meminta animasi JavaScript.

## 5. Struktur halaman utama `/`

### Hero

- Foto asli kopi/ceri kopi memenuhi area hero, memakai salah satu `hero/*.jpg` sebagai gambar utama.
- Wordmark `KopiVision ID` dengan logo berbasis biji/cangkir kopi, bukan logo FRUITSCAN.
- Headline singkat tentang membaca kematangan buah kopi.
- CTA utama `Mulai Deteksi` menuju `/deteksi` dan CTA sekunder menuju bagian fase kopi.
- Strip keunggulan bergaya editorial: `Segmentasi per buah`, `3 ruang warna`, `5 fase kematangan`.
- Entrance GSAP satu kali saat halaman dibuka. Parallax foto sangat tipis dan mati pada reduced motion.

### Cerita kopi Arabika

- Split layout foto dan teks, memakai `story/step-1.jpg` atau `hero/hero-*.jpg`.
- Menjelaskan mengapa waktu panen dan konsistensi warna penting.
- Tombol modal informasi tetap boleh dipakai jika kontennya relevan, tetapi tidak menjadi fokus utama.

### Fase kematangan

- Lima kartu foto asli dari `phases/` atau `samples/` untuk `Mentah`, `Setengah Matang`, `Matang`, `Lewat Matang`, dan `Kering / Cacat`.
- Kartu berganti komposisi secara horizontal/berurutan saat scroll melalui ScrollTrigger, tanpa scroll-jacking.
- Semua lima fase tetap terlihat dan dapat dibaca di mobile dengan susunan satu kolom.

### Penjelasan deteksi, pengganti alat deteksi inline

Komposisi mengikuti ide screenshot pengguna:

```text
┌──────────────────────────┬──────────────────────────────────┐
│ Pilih buah.               │                                  │
│ Jalankan scan.            │   foto ceri kopi asli             │
│ Baca hasilnya.            │   + panel "Yang akan terbaca"     │
│                           │                                  │
│ [Mulai Deteksi]           │                                  │
└──────────────────────────┴──────────────────────────────────┘
```

- Sisi kiri menjelaskan tiga langkah dan output yang akan diterima.
- Sisi kanan memakai foto asli `action-view.jpg` atau `samples/sample-mixed.jpg`.
- Panel transparan hanya menjelaskan bentuk keluaran: jumlah objek, fase kematangan, confidence, RGB/HSV/CIELAB, dan catatan kualitas foto. Panel tidak mengaku sebagai hasil foto tersebut.
- Tidak ada input file, kamera, atau kartu foto contoh di section ini.
- CTA membuka `/deteksi`.

### Proses KopiVision

- Empat langkah ringkas memakai foto `story/step-1.jpg` sampai `story/step-4.jpg`: unggah foto, perbaikan citra, segmentasi buah, pembacaan warna.
- Foto dan teks berpindah secara terukur ketika section masuk viewport. Tidak ada fade-in kosong pada setiap section.

### Anggota dan penutup

- Pertahankan data anggota yang tersedia, tanpa mengarang identitas baru.
- Footer memakai foto kopi asli, nama `KopiVision ID`, link `Deteksi`, `Tentang`, dan atribusi media.
- Semua link internal menuju section/route yang benar.

## 6. Struktur halaman `/deteksi`

### Header pengantar

- Breadcrumb/link kembali ke `KopiVision ID`.
- Headline dan teks singkat yang menjelaskan bahwa pengguna mengunggah foto buah kopi untuk mendapatkan segmentasi dan fase kematangan.
- Panel foto asli di sisi kanan pada desktop, ditumpuk di bawah teks pada mobile.

### Input analisis

- Tombol `Unggah Foto` dan `Buka Kamera`.
- Input file tetap memakai `accept="image/*"`.
- Kamera tetap memakai `getUserMedia` dengan fallback capture input pada browser yang tidak mendukung akses langsung.
- Pilihan denoise tetap tersedia, tetapi ditata sebagai kontrol sekunder agar tidak mengalahkan CTA utama.
- Tidak ada tombol foto contoh dan tidak ada teks `Contoh 1`, `Contoh 2`, atau nama placeholder serupa.

### Hasil analisis

- Kontrol tampilan `Hasil Perbaikan`, `Gambar Asli`, dan `Grayscale` tetap dipertahankan.
- Tab `RGB`, `HSV`, dan `CIELAB` tetap dipertahankan.
- Ringkasan fase dan diagnosis foto memakai data backend yang sama.
- Foto hasil menampilkan overlay SVG poligon.

### Aturan overlay poligon

- Hapus circle nomor, label nomor, dan semua bounding rectangle.
- Saat belum ada objek dipilih, poligon boleh tampil sebagai outline tipis dengan fill sangat transparan agar area segmentasi tetap terbaca.
- Saat objek dipilih, hanya poligon objek tersebut yang mendapat outline tebal dan fill warna fase. Objek lain dibuat redup atau hanya outline tipis.
- Klik atau keyboard Enter/Space pada area poligon tetap memilih objek.
- Fokus keyboard terlihat melalui ring yang tidak mengubah bentuk hasil.
- Detail objek ditampilkan di panel informasi di luar gambar, bukan sebagai kotak di atas buah.

## 7. Identitas visual

- Nama tampilan: `KopiVision ID`.
- Palet utama: hijau kopi gelap, crema terang, cokelat sangrai, merah ceri, dan kuning matang. Warna dipakai sebagai penanda fase, bukan dekorasi acak.
- Tipografi: sans display tegas untuk judul dan sans yang mudah dibaca untuk isi. Font tetap lokal/fallback aman bila Google Fonts tidak tersedia.
- Bentuk: kombinasi sudut tajam editorial pada frame foto dan radius sedang pada kontrol. Tidak memakai kumpulan kartu putih seragam seperti dashboard lama.
- Logo: mark sederhana bertema biji/cangkir kopi yang dibuat sebagai elemen brand proyek, bukan tiruan logo Apocalypse Coffee.
- Foto: semua visual utama diambil dari aset lokal yang sudah memiliki catatan sumber di `frontend/public/media/ATTRIBUTION.md`.

## 8. Animasi dan interaksi

- Tambah dependency `gsap` jika belum tersedia.
- Gunakan `gsap.context()` atau mekanisme cleanup setara saat komponen unmount.
- Daftarkan `ScrollTrigger` satu kali pada modul animasi.
- Hero: timeline entrance untuk eyebrow, headline, paragraf, CTA, dan foto.
- Ticker/strip keunggulan: gerak horizontal lambat dengan pause saat hover/focus, bukan carousel otomatis yang mengubah isi.
- Fase/proses: ScrollTrigger `scrub` terbatas pada panel visual, tidak mengambil alih scroll native.
- Hover: foto zoom tipis, link underline, tombol press state. Tidak ada tilt atau efek berkedip.
- `prefers-reduced-motion: reduce`: tidak ada parallax, scrub, atau entrance yang menunda konten. Semua konten langsung terlihat.
- Tidak ada animasi yang berjalan terus tanpa alasan pada halaman deteksi.

## 9. Perubahan file yang diperkirakan

- `frontend/src/App.tsx`: routing ringan `/` dan `/deteksi`, serta render shell halaman.
- `frontend/src/komponen/BilahNavigasi.tsx`: wordmark KopiVision ID, link route, dan menu mobile.
- Komponen landing baru/penyesuaian `frontend/src/komponen/` untuk hero, cerita, fase, penjelasan deteksi, proses, dan footer.
- `frontend/src/komponen/BagianDeteksiBuah.tsx`: dipindahkan ke halaman deteksi, menghapus foto contoh, menyederhanakan layout input/hasil.
- `frontend/src/komponen/KanvasSegmentasi.tsx`: hanya outline/mask poligon, tanpa kotak/circle/nomor.
- `frontend/src/data/kontenFruitscan.ts`: menjadi konten KopiVision ID dan menghapus `FOTO_CONTOH_PCT` dari UI.
- `frontend/src/gaya.css`: token, layout desktop/mobile, state route, dan motion fallback.
- `frontend/src/animasi/` atau modul sejenis: timeline GSAP dan ScrollTrigger yang terisolasi serta dibersihkan saat unmount.
- `frontend/package.json` dan lockfile: tambah `gsap` bila diperlukan.
- `frontend/index.html`: title, meta description, warna tema, dan favicon bertema kopi.
- `frontend/public/media/ATTRIBUTION.md`: dipertahankan dan diperbarui bila ada aset lokal baru.

Backend tidak diubah kecuali pengujian menemukan kebutuhan kompatibilitas yang nyata.

## 10. Verifikasi

1. `cmd /c npm --prefix frontend test`
2. `cmd /c npm --prefix frontend run build`
3. Uji route `/` dan `/deteksi` di desktop dan mobile.
4. Uji Back/Forward browser dan refresh langsung di `/deteksi` melalui fallback dev server.
5. Uji upload, kamera/fallback input, denoise, pergantian citra, tab warna, dan reset hasil.
6. Uji bahwa klik objek tidak menampilkan kotak, circle, atau nomor dan hanya menebalkan contour poligon.
7. Uji `prefers-reduced-motion` dan keyboard navigation.
8. Jalankan screenshot/inspeksi visual pada minimal `1366x768` dan ukuran mobile.
9. Pastikan tidak ada request gambar eksternal saat halaman dibuka dan semua media utama berasal dari `frontend/public/media/`.
10. Jalankan test backend yang sudah ada untuk memastikan redesign tidak mengubah pipeline API.

## 11. Keputusan yang diserahkan ke builder

- Memilih foto lokal paling sesuai untuk setiap slot berdasarkan orientasi dan crop.
- Menentukan nilai durasi/ease GSAP setelah melihat hasil visual.
- Menentukan apakah route memakai satu komponen shell atau dua shell kecil, selama Back/Forward dan refresh route bekerja.
- Menjaga nama komponen dan class baru tetap alami dalam Bahasa Indonesia.
