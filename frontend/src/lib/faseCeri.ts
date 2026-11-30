import type { HasilDeteksi } from "../tipe";

export type IdFase = "unripe" | "semi_ripe" | "ripe" | "overripe" | "diseased";
export type AksiPanen = "pick_now" | "leave" | "remove";
export type ModeTampilan = "semua" | "panen";

export type InfoFase = {
  id: IdFase;
  index: string;
  labelId: string;
  labelKode: string;
  kunciAksi: AksiPanen;
  labelAksi: string;
  warna: string;
  urlGambar: string;
  altGambar: string;
  deskripsi: string;
  catatanPanen: string;
};

export type FotoContoh = {
  id: string;
  label: string;
  hint: string;
  url: string;
};

export const FOTO_CONTOH: readonly FotoContoh[] = [
  {
    id: "mixed",
    label: "Dompolan Campur",
    hint: "26 ceri · merah & hijau",
    url: "/media/samples/sample-mixed.jpg",
  },
  {
    id: "ripe",
    label: "Dominan Matang",
    hint: "21 ceri · siap petik",
    url: "/media/samples/sample-ripe.jpg",
  },
  {
    id: "panama",
    label: "Ranting Kontras",
    hint: "17 ceri · uji Mode Panen",
    url: "/media/samples/sample-panama.jpg",
  },
  {
    id: "unripe",
    label: "Gugus Mentah",
    hint: "6 ceri · tunda panen",
    url: "/media/samples/sample-unripe.jpg",
  },
  {
    id: "overripe",
    label: "Lewat Matang",
    hint: "14 ceri · sortir cacat",
    url: "/media/samples/sample-overripe.jpg",
  },
];

export const FASE_CERI: readonly InfoFase[] = [
  {
    id: "unripe",
    index: "01",
    labelId: "Mentah",
    labelKode: "UNRIPE",
    kunciAksi: "leave",
    labelAksi: "Biarkan Matang",
    warna: "#F97316",
    urlGambar: "/media/phases/unripe.jpg",
    altGambar: "Ceri kopi hijau mentah di ranting pohon kopi",
    deskripsi:
      "Kulit ceri masih hijau keras dengan kadar sukrosa rendah. Memetik pada fase ini menghasilkan rasa sepat dan astringen pada seduhan.",
    catatanPanen: "Tunda panen 14–21 hari hingga pigmen merah mulai terbentuk.",
  },
  {
    id: "semi_ripe",
    index: "02",
    labelId: "Setengah Matang",
    labelKode: "SEMI-RIPE",
    kunciAksi: "leave",
    labelAksi: "Biarkan Matang",
    warna: "#EAB308",
    urlGambar: "/media/phases/semi_ripe.jpg",
    altGambar: "Ceri kopi kuning mengkal pada fase transisi pematangan",
    deskripsi:
      "Fase transisi kuning-oranye menjelang puncak pematangan. Gula mukilago mulai meningkat tetapi kompleksitas aroma belum penuh.",
    catatanPanen: "Pantau berkala; umumnya siap dipetik dalam 4–7 hari.",
  },
  {
    id: "ripe",
    index: "03",
    labelId: "Ceri Matang",
    labelKode: "RIPE",
    kunciAksi: "pick_now",
    labelAksi: "Petik Sekarang",
    warna: "#22C55E",
    urlGambar: "/media/phases/ripe.jpg",
    altGambar: "Dompolan ceri kopi merah matang siap petik",
    deskripsi:
      "Merah ceri merata dengan keseimbangan gula dan asam organik tertinggi. Titik panen ideal untuk mutu specialty.",
    catatanPanen: "Prioritas petik selektif pada putaran panen hari ini.",
  },
  {
    id: "overripe",
    index: "04",
    labelId: "Terlalu Matang",
    labelKode: "OVERRIPE",
    kunciAksi: "remove",
    labelAksi: "Buang Segera",
    warna: "#EF4444",
    urlGambar: "/media/phases/overripe.jpg",
    altGambar: "Ceri kopi terlalu matang berwarna merah gelap keriput",
    deskripsi:
      "Warna merah sangat gelap hingga keriput kecokelatan. Rentan mengalami fermentasi liar yang memicu cacat rasa busuk atau ferment.",
    catatanPanen: "Petik terpisah dan keluarkan dari lot mutu utama.",
  },
  {
    id: "diseased",
    index: "05",
    labelId: "Berpenyakit",
    labelKode: "DISEASED",
    kunciAksi: "remove",
    labelAksi: "Buang Segera",
    warna: "#C084FC",
    urlGambar: "/media/phases/diseased.jpg",
    altGambar: "Ceri kopi dengan bercak penyakit dan kerusakan permukaan di ranting",
    deskripsi:
      "Terdapat bercak nekrotik, jamur, atau serangan penggerek buah kopi (PBKo). Berisiko menular ke dompolan ceri sehat di sekitarnya.",
    catatanPanen: "Sanitasi ranting segera agar tidak mencemari panen berikutnya.",
  },
];

const FASE_BY_ID: Record<string, InfoFase> = Object.fromEntries(
  FASE_CERI.map((fase) => [fase.id, fase]),
);

export function ambilInfoFase(className: string): InfoFase {
  const normal = className.toLowerCase().trim().replace(/[\s-]+/g, "_");
  const cocok = FASE_BY_ID[normal];
  if (cocok) return cocok;

  return {
    id: "unripe",
    index: "00",
    labelId:
      normal
        .split("_")
        .filter(Boolean)
        .map((bagian) => bagian.charAt(0).toUpperCase() + bagian.slice(1))
        .join(" ") || "Objek",
    labelKode: normal.toUpperCase(),
    kunciAksi: "leave",
    labelAksi: "Tinjau Manual",
    warna: "#E06D2D",
    urlGambar: "/media/phases/action-view.jpg",
    altGambar: "Foto ranting ceri kopi campuran untuk tinjauan manual",
    deskripsi: "Kelas terdeteksi di luar daftar lima fase utama CherryPicker.",
    catatanPanen: "Periksa secara manual sebelum diproses.",
  };
}

export type RingkasanPanen = {
  total: number;
  petikSekarang: number;
  biarkan: number;
  buang: number;
  perKelas: Record<IdFase, number>;
};

export function ringkasPanen(deteksi: HasilDeteksi[]): RingkasanPanen {
  const perKelas: Record<IdFase, number> = {
    ripe: 0,
    semi_ripe: 0,
    unripe: 0,
    overripe: 0,
    diseased: 0,
  };
  let petikSekarang = 0;
  let biarkan = 0;
  let buang = 0;

  for (const item of deteksi) {
    const info = ambilInfoFase(item.class_name);
    if (item.class_name in perKelas) {
      perKelas[item.class_name as IdFase] += 1;
    }
    if (info.kunciAksi === "pick_now") petikSekarang += 1;
    else if (info.kunciAksi === "remove") buang += 1;
    else biarkan += 1;
  }

  return {
    total: deteksi.length,
    petikSekarang,
    biarkan,
    buang,
    perKelas,
  };
}

export function saringDeteksi(
  deteksi: HasilDeteksi[],
  mode: ModeTampilan,
): HasilDeteksi[] {
  if (mode === "semua") return deteksi;
  return deteksi.filter((item) => ambilInfoFase(item.class_name).kunciAksi !== "leave");
}
