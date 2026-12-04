# Perapihan KopiVision dan carousel

Desain pendek disetujui pengguna pada 4 Desember 2026.

## Tujuan
Mendekatkan kualitas komposisi dan gerak ke apocalypsecoffee.com, dengan identitas KopiVision dan isi tentang kopi tetap jelas.

## Pendekatan
- Dipilih: mempertahankan susunan halaman dan memperbaiki carousel menjadi gerak kartu berperspektif, hierarki tipografi, jarak, dan konsistensi komponen.
- Tidak dipilih: crossfade karena tidak memperlihatkan putaran yang diminta.
- Tidak dipilih: menyalin situs referensi seluruhnya karena konteks toko dan alat deteksi berbeda.

## Batasan
- Menu: Beranda → Fase Kematangan → Cerita Kopi → Tentang Kami.
- Foto hero PNG asli, autoplay 5000 ms, pause hover/fokus, titik, ArrowLeft/ArrowRight, serta reduced motion dipertahankan.
- Native scroll dipertahankan. Tidak menambah dependensi.
- Jangan mengubah KanvasSegmentasi.tsx, backend, model, atau perilaku deteksi.
- Tidak menambah klaim akurasi, dekorasi generik, kartu statistik palsu, atau foto anggota palsu yang diklaim asli.
- Desktop dan HP tidak boleh overflow horizontal.
- Tidak menjanjikan identik piksel atau bebas terdeteksi sebagai buatan AI.

## Keputusan pelaksanaan
Rapikan permukaan yang sudah ada, bukan mengganti identitas. Gunakan foto nyata, tulisan konkret berbahasa Indonesia, garis tepi yang selaras, dan animasi dengan tujuan jelas. Jelaskan bahasa pemrograman berdasarkan berkas proyek, dengan membedakan bahasa dari library.
