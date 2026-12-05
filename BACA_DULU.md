# Paket khusus KopiVision ID

Paket ini berisi aplikasi kopi saja: source frontend dan backend, foto kopi,
font, tes, konfigurasi, serta model aktif backend/model/yolo26n_seg_kopi.pt.

Tidak disertakan: dataset buah lain, model eksperimen, folder research/runs,
hasil pelatihan, node_modules, virtualenv, cache, atau riwayat Git.
Nama internal lama seperti kontenFruitscan.ts tetap dipertahankan agar impor
kode tidak rusak. Aplikasi yang dijalankan tetap KopiVision ID.

## Menjalankan di Windows

Pasang Python 3.11, uv, dan Node.js dengan npm. Buka terminal dalam folder
KopiVision_ID setelah ZIP diekstrak, lalu jalankan:

    uv venv .venv --python 3.11
    uv pip install --python .venv\Scripts\python.exe -r backend\requirements.txt
    npm.cmd ci --prefix frontend
    .\run_all.cmd

Buka http://127.0.0.1:5173/ setelah backend dan frontend berjalan.
Model kopi sudah ada dalam paket. Internet diperlukan saat memasang dependensi.
Kamera memerlukan izin browser. GitHub Pages hanya menyajikan frontend,
bukan backend Python. Lihat README.md untuk penjelasan penggunaan.

Dataset pelatihan tidak disertakan. Paket ini untuk menjalankan dan mengubah
aplikasi, bukan paket pelatihan ulang model.
