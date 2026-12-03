# Desain: Replikasi Struktur Editorial Referensi untuk KopiVision ID

## Intent

Landing KopiVision ID perlu mengikuti struktur visual editorial pada referensi
`apocalypsecoffee.com`, bukan hanya memakai palet kopi. Pengunjung harus langsung
memahami tiga hal: apa yang dianalisis, seperti apa laporan hasilnya, dan ke mana
harus pergi untuk menjalankan deteksi.

## Goals

- Membuat hero split: headline besar dan CTA di kiri, komposisi media kopi serta
  panel contoh hasil di kanan.
- Menambahkan announcement bar dan header tipis yang terasa seperti storefront
  editorial, tetapi memakai logo, nama, dan copy KopiVision ID.
- Menambahkan kolom media lokal bergerak vertikal dengan animasi yang ringan,
  terukur, dan berhenti pada `prefers-reduced-motion` atau fokus pengguna.
- Menambahkan manifesto typography besar dan section proses horizontal dengan
  kartu langkah yang dapat dibaca tanpa motion.
- Mengubah blok penjelasan deteksi di landing menjadi showcase seperti screenshot:
  teks di kiri, foto kopi besar dan panel hasil transparan di kanan.
- Mempertahankan `/deteksi` sebagai halaman terpisah. CTA landing berpindah ke
  route itu, bukan menampilkan upload inline di landing.
- Mempertahankan upload, kamera, fallback kamera, denoise, diagnosis, preview,
  ruang warna, dan overlay polygon pada workspace.
- Saat polygon dipilih, hanya stroke polygon yang berubah. Tidak ada bounding box,
  fill, circle, nomor, atau label visual tambahan.
- Memakai media kopi lokal yang memiliki atribusi atau status provenance yang
  jujur. Tidak mengambil kode, logo, tulisan, atau aset dari situs referensi.

## Non-goals

- Tidak mengubah backend, model, endpoint, skema respons, pipeline klasifikasi,
  atau aturan diagnosis.
- Tidak membuat halaman ecommerce, keranjang, checkout, atau akun pengguna.
- Tidak menyalin CSS/JavaScript situs referensi secara literal.
- Tidak menambahkan klaim akurasi, confidence agregat, atau kemampuan yang tidak
  berasal dari implementasi backend.
- Tidak menampilkan selector `Contoh 1` sampai `Contoh 4`.

## Layout yang dituju

```text
announcement bar
header tipis: logo KopiVision ID | navigasi | CTA Deteksi

hero editorial split
┌──────────────────────┬────────────────────────────────────┐
│ headline besar       │ kolom foto kopi bergerak           │
│ penjelasan singkat   │ foto utama + panel hasil contoh    │
│ CTA mulai scan       │                                    │
└──────────────────────┴────────────────────────────────────┘

manifesto typography besar
strip proses horizontal: 01 Unggah → 02 Petakan → 03 Baca hasil
blok showcase hasil deteksi seperti screenshot
fase kematangan / cerita / anggota / footer

/deteksi
hero workspace + upload/kamera + hasil analisis
```

## Motion

- GSAP/ScrollTrigger yang sudah dipakai proyek tetap menjadi dasar animasi.
- Hero memakai entrance berurutan untuk headline, CTA, media, dan panel hasil.
- Kolom foto memakai transform vertikal berbasis compositor, bukan perubahan
  layout per frame.
- Section proses memakai horizontal reveal atau pin yang tetap memiliki fallback
  normal-flow saat viewport sempit.
- Semua animasi dibungkus cleanup lifecycle React, menghormati
  `prefers-reduced-motion`, dan tidak menghalangi keyboard navigation.
- Hover/focus hanya memberi perubahan kecil pada tombol, media, dan panel. Tidak
  ada autoplay video atau efek berat yang membutuhkan GPU besar.

## Identitas dan media

- Brand yang tampil: `KopiVision ID`.
- Logo: tanda kopi yang dibuat dari komponen SVG internal, bukan logo referensi.
- Font dan token visual boleh mengambil arah editorial condensed/mono, tetapi
  tidak memuat stylesheet situs referensi secara remote.
- Semua gambar disimpan di `frontend/public/media/` dan dicatat di
  `frontend/public/media/ATTRIBUTION.md`.
- Foto yang provenance publiknya belum terbukti tetap diberi status belum
  terverifikasi. Tidak boleh diberi lisensi atau sumber rekaan.

## Halaman deteksi

- Route `/deteksi` tetap memakai komponen workspace yang ada.
- Landing hanya berisi penjelasan dan CTA menuju `/deteksi`.
- Route unknown kembali ke `/`, Back/Forward tetap bekerja.
- API dan bentuk data hasil tidak berubah.

## Keputusan panel showcase

- Panel hasil pada hero dan showcase adalah preview editorial statis, bukan hasil
  backend yang disamarkan sebagai analisis pengguna.
- Copy panel menggunakan istilah yang benar-benar didukung produk, seperti
  `Pratinjau laporan`, `Buah kopi`, `Fase kematangan`, dan `RGB · HSV · CIELAB`.
- Tidak boleh menampilkan angka confidence, akurasi, diagnosis, atau persentase
  hasil yang dibuat khusus untuk dekorasi landing.

## Keputusan visual lanjutan

- Parallax scroll menjadi bagian utama landing: layer media, teks, panel hasil,
  manifesto, dan strip proses bergerak dengan kedalaman berbeda saat pengguna
  menggulir.
- Parallax harus tetap terasa seperti komposisi editorial referensi, tetapi
  memakai implementasi GSAP/ScrollTrigger internal dan fallback statis saat
  reduced motion atau perangkat kecil.
- Targetnya adalah kemiripan struktur dan ritme visual yang tinggi, bukan salinan
  pixel-perfect atau penggunaan aset/kode dari situs referensi.

## Accessibility dan responsive

- Heading hierarchy, landmark, alt text, focus visible, `aria-pressed`, dan
  keyboard polygon selection dipertahankan.
- Menu mobile memiliki label, `aria-expanded`, dan penutupan yang dapat dijangkau
  keyboard.
- Layout utama berubah menjadi satu kolom pada viewport kecil.
- Horizontal process tidak menjadi satu-satunya cara membaca informasi.

## Pendekatan yang dipilih

1. **Replikasi struktur editorial dengan identitas sendiri (dipilih):** paling
   dekat dengan target visual dan tetap menjaga batas aset, brand, serta backend.
2. Salinan visual literal: ditolak karena terlalu bergantung pada identitas dan
   implementasi situs referensi.
3. Landing kopi baru dari nol: ditolak karena tidak memenuhi target kemiripan
   struktur yang diminta.

## Batas keputusan untuk implementasi

- Builder boleh memilih komposisi foto dan detail timing selama struktur di atas
  terlihat jelas pada desktop dan mobile.
- Builder tidak boleh mengubah kontrak API atau memindahkan upload kembali ke
  landing.
- Jika media asli tidak bisa dibuktikan provenance-nya, gunakan status atribusi
  yang jujur dan jangan mengklaim sumber.
