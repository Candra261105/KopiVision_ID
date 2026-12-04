export type KodeKelasKematangan = "unripe" | "semi_ripe" | "ripe" | "overripe" | "dry";

export type RuangWarna = "RGB" | "HSV" | "CIELAB";

export type JenisTampilanCitra = "citra_perbaikan" | "citra_asli" | "citra_grayscale";

export type MetodeDenoise = "median" | "gaussian" | "none";

export interface DiagnosisCitra {
  kecerahan: number;
  kontras: number;
  ketajaman: number;
  status: string;
}

export interface HasilRuangWarna {
  persentase: Record<KodeKelasKematangan, number>;
  kategori_akhir: string;
  kelas_kode: KodeKelasKematangan;
}

export interface TigaRuangWarna {
  RGB: HasilRuangWarna;
  HSV: HasilRuangWarna;
  CIELAB: HasilRuangWarna;
}

export interface UkuranCitra {
  width: number;
  height: number;
}

export interface ObjekKopi {
  id: number;
  objek: string;
  confidence_pct: number;
  hasil_deteksi: TigaRuangWarna;
  keterangan_objek: string[];
  verifikasi_pengguna: string;
  ukuran_citra: UkuranCitra;
  poligon: [number, number][];
}

export interface ResponsDeteksi {
  diagnosis: DiagnosisCitra;
  citra_asli: string;
  citra_grayscale: string;
  citra_perbaikan: string;
  daftar_objek: ObjekKopi[];
}

export interface InfoModel {
  nama_model: string;
  ukuran_citra: number;
  ambang_confidence: number;
  daftar_kelas: KodeKelasKematangan[];
  label_kelas: Record<KodeKelasKematangan, string>;
}

export interface ItemInfoModal {
  kunci: string;
  judul: string;
  subjudul: string;
  paragraf: string[];
  poin: string[];
  sumber?: { label: string; url: string };
}

export interface DataFaseKopi {
  kode: KodeKelasKematangan;
  judul: string;
  deskripsi: string;
  gambar: string;
  posisiTeks: "kanan" | "kiri";
}

export interface DataAnggota {
  nama: string;
  npm: string;
  foto: string;
}
