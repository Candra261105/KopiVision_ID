# Desain Redesign Frontend: Gaya Apocalypse Coffee untuk CherryPicker Lab

Tanggal: 2026-11-29  
Pendekatan terpilih: **A — Replika Struktural Penuh `apocalypsecoffee.com` (diadaptasi ke domain inspeksi ceri kopi & backend CherryPicker YOLOv8s)**

## 1. Tujuan & Batasan
- Menyamakan ritme visual, palet warna, tipografi display, keyframe CSS, dan JS scroll engine milik `https://apocalypsecoffee.com`.
- Mengganti seluruh ilustrasi berbasis kode (`<svg>` ranting hero dan `.specimen-orb` CSS gradient) dengan **foto kopi/ceri kopi asli** serta aset potongan biji/ceri transparan lokal di `frontend/public/media/`.
- Mempertahankan seluruh teks antarmuka dalam **Bahasa Indonesia** yang ringkas dan jujur terhadap batasan model (`ripe`, `semi_ripe`, `unripe`, `overripe`, `diseased`, mAP@0.5 `91,2%`).
- Menjaga **Inspection Studio** (`DetectionCanvas` dengan `toPercentBox()`, unggah foto, kamera, Mode Semua Kelas & Action View, serta tombol muat cepat foto contoh) agar tetap langsung bisa dipakai.
- Mematuhi `prefers-reduced-motion: reduce` dan `0px` horizontal overflow di desktop (`1280px`) maupun mobile (`390px`).

## 2. Sistem Visual (Token & Tipografi)
| Token | Nilai | Peran |
|---|---|---|
| `--paper-cream` | `#F0EDE8` | Latar Hero & kartu dalam section oranye |
| `--charcoal-deep` | `#0D0D0D` | Latar Manifesto, Alur Inspeksi, dan Studio |
| `--charcoal-elevated` | `#141414` | Panel dan permukaan sekunder |
| `--footer-black` | `#080808` | Footer dengan transisi tepi organik |
| `--apoc-orange` | `#E06D2D` | Aksen utama, tombol pil taktil, dan section Horizontal Scroll 5 Fase |
| `--ink-dark` | `#141210` | Teks utama di atas permukaan krem/oranye |
| `--ink-cream` | `#F0EDE8` | Teks utama di atas permukaan gelap |
| `--font-display` | `Bebas Neue` | Judul condensed raksasa (~`clamp(3.2rem, 6.6vw, 5.4rem)`) |
| `--font-sans` | `DM Sans` | Teks isi dan deskripsi kartu |
| `--font-mono` | `DM Mono` | Eyebrow, badge fase (`01 / 05`), telemetri model |

Catatan tombol taktil: tombol utama memakai border gelap + `box-shadow: 4px 4px 0 #141210` yang bergeser (`translate(-2px, -2px)`) saat hover seperti tombol di `apocalypsecoffee.com`.

## 3. Arsitektur Section & Animasi (Keyframe + JS Scroll)
Urutan halaman dari atas ke bawah:

1. **Announcement Bar & Navbar Sticky**
   - Top bar tipis `#0D0D0D` berisi status live model (`CHERRYPICKER YOLOV8S · 5 FASE · mAP@0.5 91.2% · STATUS ONLINE/OFFLINE`).
   - Navbar transparan/krem dengan logo mark foto ceri/stempel, link cepat `#manifesto`, `#spektrum`, `#alur`, `#studio`, dan CTA oranye **"Uji Foto Sekarang"**.
2. **Hero Krem (`#F0EDE8`) — `HeroParallax.tsx`**
   - Kiri: headline condensed besar bertingkat dengan animasi masuk `sr-rise` / `pt-word`, badge `DM Mono`, tombol taktil **"Mulai Inspeksi Foto"** (`#studio`) + **"Lihat 5 Fase"** (`#spektrum`).
   - Kanan: **2 lajur foto kopi asli berjalan berlawanan arah** (`hm-colUp` & `hm-colDown`, masing-masing berisi loop ganda kartu foto ceri kopi asli tanpa jeda).
   - Lapisan melayang (*floating coffee elements*): potongan gambar biji/ceri kopi asli transparan (PNG/WebP lokal, bukan `<svg>` atau CSS shape) bergerak dengan kombinasi keyframe `hm-bean-sweep` / `bean-sweep` dan `ac-wiggle`, plus parallax ringan saat scroll.
3. **Manifesto Gelap Scroll-Lit (`#0D0D0D`) — `ScrollManifesto.tsx`**
   - Teks editorial besar menjelaskan mengapa sortasi manual rentan bias cahaya dan mengapa `CherryPicker` memisahkan 5 fase di ranting.
   - **JS Scroll Engine**: menghitung progres scroll relatif terhadap tinggi section (`0..1`) dan menyalakan kata demi kata dari redup (`opacity: 0.22`) ke terang penuh (`opacity: 1`, sorotan `#E06D2D` pada kata kunci).
4. **Horizontal Scroll Oranye (`#E06D2D`) — `MaturitySpectrum.tsx`**
   - Batas atas memakai pemisah tepi sobekan (`tear`) organik menghubungkan `#0D0D0D` ke `#E06D2D` (murni elemen pemisah layout).
   - **JS Sticky Horizontal Scroll**: tinggi section desktop diatur dinamis (`scrollHeight` proporsional jumlah kartu), `.hs__pin` menempel `sticky top: 0`, dan scroll vertikal menggeser `.hs__track` secara horizontal (`translate3d(-Xpx, 0, 0)`) sambil memberi rotasi miring dinamis (`rotate(deg)`) dan offset vertikal halus pada tiap kartu `.perk`.
   - Berisi **5 kartu fase CherryPicker** (`01 Unripe / Mentah`, `02 Semi Ripe / Mengkal`, `03 Ripe / Siap Petik`, `04 Overripe / Lewat Matang`, `05 Diseased / Terinfeksi`) + **1 kartu Ringkasan Action View**, **semuanya menampilkan foto asli ceri kopi** (menggantikan `.specimen-orb`) dan panel detail dengan transisi `pdpInfoIn` saat kartu diklik/dipilih.
   - Di layar mobile (`<= 768px`) atau saat `prefers-reduced-motion: reduce`, trek otomatis berubah menjadi daftar horizontal/vertikal yang bisa digeser nyaman tanpa sticky lock.
5. **Alur Kerja Lapangan (`#141414`) — `WorkflowStory.tsx`**
   - Kartu miring bergaya `.hs.story` dengan foto asli kebun/panen/sortasi yang menampilkan 4 langkah praktis (`01 Tangkap Ranting`, `02 Deteksi YOLOv8s`, `03 Toggle Action View`, `04 Cek Batasan Model`) dengan animasi reveal saat masuk viewport.
6. **Inspection Studio (`#0D0D0D`) — `InspectionStudio.tsx` & `DetectionCanvas.tsx`**
   - Mempertahankan penuh uploader drag-and-drop, kamera browser, toggle **Semua Kelas (5)** vs **Action View (Petik / Jangan)**, panel ringkasan per kelas, klik sorot bounding box (`toPercentBox` akurat), plus **bar "Coba Foto Contoh"** berisi 4-5 foto uji lokal di `public/media/samples/` agar user bisa langsung menguji tanpa mencari file manual.
7. **Footer (`#080808`) — `FieldNotesFooter.tsx`**
   - Transisi tepi atas organik, ringkasan metadata model aktif dari `/api/model-info`, dan catatan keterbatasan jujur (hanya ceri di ranting, bukan biji sangrai/daun).

## 4. Strategi Media Asli (Zero Code-Drawn Illustrations)
Semua media diunduh dari sumber berlisensi CC/CC0 (Openverse / Flickr CC / `pd.w.org` + 6 foto terverifikasi di `C:\Users\dragon\Downloads\coffee_test_images\`) lalu disimpan di `frontend/public/media/` (tidak hotlink CDN eksternal yang berisiko 429/CORS):
- `frontend/public/media/beans/` — 6–8 aset PNG/WebP biji & ceri kopi berlatar transparan (diproses bersih alpha channel-nya dengan Python Pillow dari foto CC/CC0 atau sumber transparan bebas hak cipta) untuk animasi `hm-bean-sweep` + `ac-wiggle` di Hero.
- `frontend/public/media/hero/` — 8–10 foto asli ceri kopi, ranting, kebun, dan panen untuk lajur `hm-colUp` / `hm-colDown`.
- `frontend/public/media/phases/` — 6 foto asli representatif untuk 5 fase kematangan (`unripe`, `semi_ripe`, `ripe`, `overripe`, `diseased`) + 1 foto panen campuran untuk kartu Action View.
- `frontend/public/media/story/` — 4 foto asli suasana petik/kebun/sortasi untuk section Alur Kerja.
- `frontend/public/media/samples/` — salinan ringan dari foto ceri kopi terverifikasi untuk tombol **"Coba Foto Contoh"** satu-klik di Studio.
- `frontend/public/media/ATTRIBUTION.md` — catatan lisensi dan URL sumber asli setiap aset.

## 5. Rencana Pengujian & Verifikasi
- **Unit Test (Vitest)**:
  - `src/lib/scrollMotion.ts`: fungsi murni untuk menghitung word-illumination ratio manifesto, progress & `translate3d`/`rotate` horizontal scroll, dan fallback nol saat `reducedMotion = true`.
  - Mempertahankan lulusnya seluruh test `boxes.test.ts`, `cherryPhases.test.ts`, `parallax.test.ts`.
- **Build & Typecheck**: `cmd /c "npm --prefix frontend test && npm --prefix frontend run build"`.
- **Playwright Live Verification**:
  - Menyalakan backend + frontend sementara, mengecek hero desktop (`1280×800`) dan mobile (`390×844`), scroll melalui manifesto (memverifikasi kata menyala progresif), scroll melalui `.hs.apart` (memverifikasi `translate3d` horizontal bergerak mulus), memastikan semua `<img>` berstatus `complete && naturalWidth > 0`, memastikan `scrollWidth <= innerWidth`, menguji klik **"Coba Foto Contoh"** di `#studio` hingga bounding box merender presisi di atas foto, lalu mematikan server uji setelah selesai.
