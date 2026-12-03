# KopiVision ID — Editorial Photo Redesign dan Overlay Segmentasi

## Tujuan

Membuat landing KopiVision ID lebih dekat dengan ritme editorial referensi: hero foto besar, headline kuat, section tinggi dengan pergantian warna, foto nyata per cerita, serta animasi JavaScript/GSAP yang halus. Identitas, copy, logo, kode, stylesheet, dan aset Apocalypse Coffee tetap tidak disalin.

Pada workspace deteksi, setiap buah harus dapat dipilih dengan klik di area mana pun di dalam polygon. Tampilan hasil hanya outline kontur buah dan nomor buah, tanpa bounding box.

## Pendekatan yang dipilih

1. **Editorial foto-led (dipilih):** pertahankan React/Vite/GSAP dan route yang ada, tetapi ubah komposisi landing menjadi lebih art-directed dengan foto lokal/public berlisensi jelas. Foto yang belum terverifikasi tidak dipakai sebagai klaim sumber.
2. **Rebuild penuh dengan library animasi baru:** ditolak karena menambah dependency dan memperbesar risiko pada laptop serta workspace deteksi.
3. **Polish CSS kecil:** ditolak karena tidak cukup untuk mengubah ritme halaman dan menghilangkan placeholder visual.

## Cakupan landing

- Hero satu layar dengan foto kopi nyata, headline besar, CTA utama, dan media overlap.
- Manifesto gelap dengan type-led moment.
- Proses memakai foto lokal nyata dan track horizontal yang tetap normal-flow pada mobile.
- Showcase deteksi memakai foto nyata dan panel preview statis.
- Cerita, fase kematangan, serta footer memakai foto berbeda agar halaman tidak terasa mengulang satu aset.
- Kartu anggota mengganti ilustrasi placeholder dengan foto pendukung kopi yang nyata. Foto pendukung tidak diberi alt atau copy yang mengklaim sebagai potret anggota.
- Motion memakai JavaScript/GSAP: entrance hero satu kali, reveal foto, parallax media ringan, hover zoom, dan cleanup `context.revert()`. `prefers-reduced-motion` memakai keadaan statis.

## Cakupan overlay deteksi

- Render satu polygon transparan sebagai hit-area dengan titik yang sama dengan outline.
- Render outline polygon terpisah dengan `fill="none"`.
- Klik pada tengah maupun tepi polygon memilih objek yang sama.
- Nomor buah dirender di centroid polygon, bukan sebagai bounding box. Nomor tidak menerima pointer event.
- Hilangkan focus outline kotak pada SVG. Fokus keyboard tetap tersedia dengan perubahan outline polygon yang terlihat.
- Backend, model, API, dan pipeline klasifikasi tidak diubah.

## Batasan dan verifikasi

- Semua media baru disimpan lokal di `frontend/public/media/` dan dicatat di `ATTRIBUTION.md`.
- Tidak menyalin asset atau kode dari Apocalypse Coffee.
- Test frontend, build, dan smoke E2E Opera dijalankan setelah perubahan. Backend hanya diuji regresi karena tidak disentuh.
