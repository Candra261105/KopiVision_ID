import { aset } from "../aset";
import type { DataAnggota, DataFaseKopi, ItemInfoModal } from "../tipe";

export const NAMA_MEREK = "KopiVision ID";

export interface TautanNavigasi {
  id: "beranda" | "jenis-buah" | "fase-kopi" | "deteksi" | "tentang-kami";
  label: string;
}

export const DAFTAR_NAVIGASI: TautanNavigasi[] = [
  { id: "beranda", label: "Beranda" },
  { id: "fase-kopi", label: "Fase Kematangan" },
  { id: "jenis-buah", label: "Cerita Kopi" },
  { id: "deteksi", label: "Deteksi" },
  { id: "tentang-kami", label: "Tentang Kami" },
];

export const KEUNGGULAN_HERO = [
  { id: "area", baris1: "Deteksi area", baris2: "pada buah" },
  { id: "warna", baris1: "Baca warna", baris2: "tiga ruang" },
  { id: "info", baris1: "Informasi", baris2: "lengkap" },
] as const;

export const DESKRIPSI_KOPI_ARABIKA =
  "Kopi arabika (Coffea arabica) adalah spesies tanaman kopi pertama yang dibudidayakan dan mencakup sekitar 60% produksi kopi global. Tanaman ini tumbuh optimal di dataran tinggi (sekitar 600–2.000 mdpl) dengan suhu sejuk, menghasilkan biji kopi beraroma kompleks, rasa cenderung asam dan manis, serta kadar kafein lebih rendah dibanding robusta.";

export const DAFTAR_FASE_KOPI: DataFaseKopi[] = [
  {
    kode: "ripe",
    judul: "Matang (Ripe)",
    deskripsi:
      "Puncak kematangan optimal ditandai oleh warna merah cerah hingga merah tua yang siap dipanen karena memiliki keseimbangan gula, keasaman, dan aroma terbaik.",
    gambar: aset("/media/phases/ripe.jpg"),
    posisiTeks: "kanan",
  },
  {
    kode: "semi_ripe",
    judul: "Setengah Matang (Semi-Ripe)",
    deskripsi:
      "Selanjutnya, warna kulit berubah menjadi kuning hingga jingga kemerahan pada fase setengah matang saat akumulasi gula dan aroma khas mulai terbentuk.",
    gambar: aset("/media/phases/semi_ripe.jpg"),
    posisiTeks: "kanan",
  },
  {
    kode: "overripe",
    judul: "Lewat Matang (Overripe)",
    deskripsi:
      "Jika dibiarkan melewati masa panen, buah menjadi merah gelap kehitaman hingga hitam, menandakan buah mulai mengering atau mengalami fermentasi berlebih sehingga mutu rasanya menurun.",
    gambar: aset("/media/phases/overripe.jpg"),
    posisiTeks: "kanan",
  },
  {
    kode: "unripe",
    judul: "Mentah (Unripe)",
    deskripsi:
      "Pada fase awal, buah berwarna hijau yang menandakan buah masih muda atau belum matang dengan kadar gula rendah dan rasa yang cenderung sepat.",
    gambar: aset("/media/phases/unripe.jpg"),
    posisiTeks: "kiri",
  },
  {
    kode: "dry",
    judul: "Kering / Cacat (Dry)",
    deskripsi:
      "Buah kopi berwarna cokelat tua hingga hitam kusam dengan permukaan berkerut menandakan biji telah mengering di pohon atau cacat pascapanen sehingga perlu dipisahkan saat sortasi.",
    gambar: aset("/media/phases/diseased.jpg"),
    posisiTeks: "kanan",
  },
];

export const DAFTAR_ANGGOTA: DataAnggota[] = [
  { nama: "Candra Prayoga", npm: "1062309", foto: aset("/media/anggota/anggota-1.jpg") },
  { nama: "Giovani Siburian", npm: "1062315", foto: aset("/media/anggota/anggota-2.jpg") },
  { nama: "Igus Wiyandi", npm: "1062211", foto: aset("/media/anggota/anggota-3.jpg") },
  { nama: "Monika", npm: "1062320", foto: aset("/media/anggota/anggota-4.jpg") },
];

export interface SlideHero {
  gambar: string;
  judul: string;
  keterangan: string;
  alt: string;
}

// Foto lapangan yang tersedia di repo. Bukan hasil generate, bukan ilustrasi kode.
export const SLIDE_HERO: SlideHero[] = [
  {
    gambar: aset("/media/hero/hero-1.png"),
    judul: "DOMPOLAN MERAH",
    keterangan: "Ceri siap petik · foto lapangan",
    alt: "Dompolan ceri kopi merah, kuning, dan hijau di ranting",
  },
  {
    gambar: aset("/media/hero/hero-3.png"),
    judul: "KUNING TRANSISI",
    keterangan: "Fase setengah matang · foto lapangan",
    alt: "Ceri kopi kuning dan hijau di ranting",
  },
  {
    gambar: aset("/media/hero/hero-6.png"),
    judul: "BIJI KERING",
    keterangan: "Sebelum sangrai · hasil kupas kulit",
    alt: "Tumpukan biji kopi kering yang sudah dikupas kulitnya",
  },
  {
    gambar: aset("/media/hero/hero-4.png"),
    judul: "SANGRAI KECIL",
    keterangan: "Biji matang sangrai · keluar dari drum",
    alt: "Mesin sangrai kopi menuangkan biji cokelat matang ke wadah pendingin",
  },
  {
    gambar: aset("/media/hero/hero-8.png"),
    judul: "DINGIN CEPAT",
    keterangan: "Biji setelah sangrai · wadah pendingin",
    alt: "Biji kopi sangrai diaduk di wadah pendingin",
  },
];

export interface CatatanCerita {
  tag: string;
  teks: string;
}

export const CATATAN_CERITA: CatatanCerita[] = [
  { tag: "PANEN", teks: "Ceri matang dipetik satu per satu, bukan dipanen sekaligus." },
  { tag: "WARNA", teks: "Kulit buah bergerak dari hijau, kuning, merah, lalu merah tua." },
  { tag: "LAPANGAN", teks: "Satu dompolan bisa memuat beberapa fase dalam satu foto." },
  { tag: "RGB", teks: "Tiga kanal dibaca apa adanya: merah, hijau, biru." },
  { tag: "HSV", teks: "Rona dipisahkan dari terang cahaya agar bayangan tidak menipu." },
  { tag: "CIELAB", teks: "Terang dan warna dibaca mendekati cara mata membedakannya." },
  { tag: "KONTUR", teks: "Batas buah mengikuti bentuk aslinya, bukan kotak persegi." },
  { tag: "BATAS", teks: "Buah kecil, bertumpuk, atau buram tetap perlu diperiksa ulang." },
];

export const KAMUS_MODAL_INFORMASI: Record<string, ItemInfoModal> = {
  "selengkapnya-arabika": {
    kunci: "selengkapnya-arabika",
    judul: "Karakteristik Kopi Arabika",
    subjudul: "Asal-usul, varietas, dan hal yang perlu diperhatikan saat membaca buah",
    paragraf: [
      "Arabika (Coffea arabica) berasal dari Ethiopia, tempat sebagian besar keragaman genetik spesies ini ditemukan. Menurut World Coffee Research, bijinya kemudian dibawa ke Yaman dan dibudidayakan sebagai tanaman pertanian.",
      "Arabika bukan satu varietas tunggal. Petani dan pemulia telah menyeleksi serta mengembangkan puluhan varietas dengan sifat dan adaptasi yang berbeda. Katalog World Coffee Research mencatat karakter seperti potensi hasil, mutu seduhan, dan ketahanan terhadap penyakit.",
      "Di KopiVision, yang diperiksa adalah tampilan buah pada foto: kontur dan komposisi warnanya. Hasil fase kematangan bukan identifikasi varietas, penilaian rasa seduhan, atau diagnosis penyakit. Kondisi buah tetap perlu diperiksa langsung.",
    ],
    poin: [
      "Kenali varietas yang ditanam. Kebutuhan lingkungan dan karakter buah tidak selalu sama antarvarietas.",
      "Periksa buah satu per satu. Dalam satu ranting, beberapa buah dapat berada pada fase yang berbeda.",
      "Gunakan foto tajam dengan cahaya merata. Bayangan, silau, dan buah yang saling menutupi dapat memengaruhi pembacaan warna.",
      "Gunakan hasil sebagai bahan pemeriksaan, bukan pengganti keputusan petani atau uji mutu kopi.",
    ],
    sumber: {
      label: "Baca panduan Arabika di World Coffee Research",
      url: "https://varieties.worldcoffeeresearch.org/arabica",
    },
  },
  "tentang-kopivision": {
    kunci: "tentang-kopivision",
    judul: "Tentang KopiVision ID",
    subjudul: "Aplikasi Pengolahan Citra Digital untuk buah kopi",
    paragraf: [
      "KopiVision ID menggabungkan segmentasi instance YOLO26n-seg dengan perbaikan kualitas citra berbasis OpenCV dan analisis tiga ruang warna.",
      "Setiap buah kopi yang terdeteksi dievaluasi pikselnya satu per satu untuk menghasilkan rasio fase kematangan dan catatan kondisi fisik objek.",
    ],
    poin: [
      "Model terlatih pada dataset buah kopi dengan ukuran masukan 640 piksel dan ambang kepercayaan 0.45.",
      "Erosi masker 1 piksel mencegah warna daun atau latar belakang memengaruhi pembacaan warna kulit buah.",
    ],
  },
  "tujuan-website": {
    kunci: "tujuan-website",
    judul: "Tujuan Website",
    subjudul: "Mendukung identifikasi visual panen kopi secara objektif",
    paragraf: [
      "Website ini dirancang untuk membantu pengguna mengenali tingkat kematangan buah kopi dari foto lapangan secara cepat tanpa alat laboratorium mahal.",
    ],
    poin: [
      "Menampilkan diagnosis kualitas foto (kecerahan, kontras, ketajaman) sebelum analisis warna dijalankan.",
      "Membandingkan hasil klasifikasi RGB, HSV, dan CIELAB secara transparan untuk setiap buah.",
    ],
  },
  "manfaat-sistem": {
    kunci: "manfaat-sistem",
    judul: "Manfaat Sistem",
    subjudul: "Sortasi lebih konsisten dan terdokumentasi",
    paragraf: [
      "Sistem menandai buah yang menyentuh tepi bingkai, berukuran terlalu kecil, atau saling bertumpuk agar pengguna tahu buah mana yang perlu dicek ulang.",
    ],
    poin: [
      "Mengurangi subjektivitas pengamatan mata terhadap warna merah, kuning, atau ungu gelap.",
      "Dapat diuji langsung lewat unggah berkas atau kamera perangkat.",
    ],
  },
  "deteksi-jenis-buah": {
    kunci: "deteksi-jenis-buah",
    judul: "Deteksi Jenis Buah",
    subjudul: "Segmentasi instance YOLO26n-seg",
    paragraf: [
      "Tahap pertama mendeteksi dan melokalisasi setiap buah kopi pada foto dengan poligon segmentasi yang mengikuti kontur asli buah.",
    ],
    poin: [
      "Mendeteksi banyak buah dalam satu ranting sekaligus beserta nilai keyakinan masing-masing.",
      "Menyaring latar daun dan ranting sebelum piksel kulit buah dihitung.",
    ],
  },
  "deteksi-warna-buah": {
    kunci: "deteksi-warna-buah",
    judul: "Deteksi Warna Buah",
    subjudul: "Perbandingan ruang warna RGB, HSV, dan CIELAB",
    paragraf: [
      "Sebelum warna diekstrak, citra melewati denoiser 3x3 serta koreksi adaptif Gamma, CLAHE pada kanal L*, dan Sharpen bila foto terlalu gelap, datar, atau buram.",
    ],
    poin: [
      "RGB membaca komposisi kanal merah, hijau, dan biru secara langsung.",
      "HSV memisahkan rona warna (Hue) dari intensitas cahaya sehingga lebih stabil terhadap bayangan.",
      "CIELAB mengevaluasi sumbu L* (terang), a* (hijau–merah), dan b* (biru–kuning) mendekati persepsi mata manusia.",
    ],
  },
  "tingkat-kematangan": {
    kunci: "tingkat-kematangan",
    judul: "Tingkat Kematangan",
    subjudul: "5 kategori fase buah kopi",
    paragraf: [
      "Setiap buah diklasifikasikan ke salah satu dari 5 kelas kematangan berdasarkan aturan persentase piksel berimbang dari notebook riset PCT.",
    ],
    poin: [
      "Mentah (Unripe): dominan hijau.",
      "Setengah Matang (Semi-Ripe): kuning hingga jingga kemerahan.",
      "Matang (Ripe): merah cerah hingga merah tua siap panen.",
      "Lewat Matang (Overripe): merah gelap keunguan hingga kehitaman.",
      "Kering / Cacat (Dry): gelap kusam dan berkerut.",
    ],
  },
};
