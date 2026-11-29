import type { Detection } from "../types";

export type CherryPhaseId = "unripe" | "semi_ripe" | "ripe" | "overripe" | "diseased";
export type HarvestActionKey = "pick_now" | "leave" | "remove";
export type InspectionViewMode = "all" | "action";

export type CherryPhaseMeta = {
  id: CherryPhaseId;
  index: string;
  labelId: string;
  labelEn: string;
  actionKey: HarvestActionKey;
  actionLabel: string;
  colorHex: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  harvestNote: string;
};

export type SamplePhotoItem = {
  id: string;
  label: string;
  hint: string;
  url: string;
};

export const CHERRY_SAMPLE_PHOTOS: readonly SamplePhotoItem[] = [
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
    hint: "17 ceri · uji Action View",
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

export const CHERRY_PHASES: readonly CherryPhaseMeta[] = [
  {
    id: "unripe",
    index: "01",
    labelId: "Mentah",
    labelEn: "UNRIPE",
    actionKey: "leave",
    actionLabel: "Biarkan Matang",
    colorHex: "#F97316",
    imageUrl: "/media/phases/unripe.jpg",
    imageAlt: "Ceri kopi hijau mentah di ranting pohon kopi",
    description:
      "Kulit ceri masih hijau keras dengan kadar sukrosa rendah. Memetik pada fase ini menghasilkan rasa sepat dan astringen pada seduhan.",
    harvestNote: "Tunda panen 14–21 hari hingga pigmen merah mulai terbentuk.",
  },
  {
    id: "semi_ripe",
    index: "02",
    labelId: "Setengah Matang",
    labelEn: "SEMI-RIPE",
    actionKey: "leave",
    actionLabel: "Biarkan Matang",
    colorHex: "#EAB308",
    imageUrl: "/media/phases/semi_ripe.jpg",
    imageAlt: "Ceri kopi kuning mengkal pada fase transisi pematangan",
    description:
      "Fase transisi kuning-oranye menjelang puncak pematangan. Gula mukilago mulai meningkat tetapi kompleksitas aroma belum penuh.",
    harvestNote: "Pantau berkala; umumnya siap dipetik dalam 4–7 hari.",
  },
  {
    id: "ripe",
    index: "03",
    labelId: "Ceri Matang",
    labelEn: "RIPE",
    actionKey: "pick_now",
    actionLabel: "Petik Sekarang",
    colorHex: "#22C55E",
    imageUrl: "/media/phases/ripe.jpg",
    imageAlt: "Dompolan ceri kopi merah matang siap petik",
    description:
      "Merah ceri merata dengan keseimbangan gula dan asam organik tertinggi. Titik panen ideal untuk mutu specialty.",
    harvestNote: "Prioritas petik selektif pada putaran panen hari ini.",
  },
  {
    id: "overripe",
    index: "04",
    labelId: "Terlalu Matang",
    labelEn: "OVERRIPE",
    actionKey: "remove",
    actionLabel: "Buang Segera",
    colorHex: "#EF4444",
    imageUrl: "/media/phases/overripe.jpg",
    imageAlt: "Ceri kopi terlalu matang berwarna merah gelap keriput",
    description:
      "Warna merah sangat gelap hingga keriput kecokelatan. Rentan mengalami fermentasi liar yang memicu cacat rasa busuk atau ferment.",
    harvestNote: "Petik terpisah dan keluarkan dari lot mutu utama.",
  },
  {
    id: "diseased",
    index: "05",
    labelId: "Berpenyakit",
    labelEn: "DISEASED",
    actionKey: "remove",
    actionLabel: "Buang Segera",
    colorHex: "#C084FC",
    imageUrl: "/media/phases/diseased.jpg",
    imageAlt: "Ceri kopi dengan bercak penyakit dan kerusakan permukaan di ranting",
    description:
      "Terdapat bercak nekrotik, jamur, atau serangan penggerek buah kopi (PBKo). Berisiko menular ke dompolan ceri sehat di sekitarnya.",
    harvestNote: "Sanitasi ranting segera agar tidak mencemari panen berikutnya.",
  },
];

const PHASE_BY_ID: Record<string, CherryPhaseMeta> = Object.fromEntries(
  CHERRY_PHASES.map((phase) => [phase.id, phase]),
);

export function getPhaseMeta(className: string): CherryPhaseMeta {
  const normalized = className.toLowerCase().trim().replace(/[\s-]+/g, "_");
  const matched = PHASE_BY_ID[normalized];
  if (matched) return matched;

  return {
    id: "unripe",
    index: "00",
    labelId:
      normalized
        .split("_")
        .filter(Boolean)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ") || "Objek",
    labelEn: normalized.toUpperCase(),
    actionKey: "leave",
    actionLabel: "Tinjau Manual",
    colorHex: "#E06D2D",
    imageUrl: "/media/phases/action-view.jpg",
    imageAlt: "Foto ranting ceri kopi campuran untuk tinjauan manual",
    description: "Kelas terdeteksi di luar daftar lima fase utama CherryPicker.",
    harvestNote: "Periksa secara manual sebelum diproses.",
  };
}

export type HarvestSummary = {
  total: number;
  pickNow: number;
  leaveAlone: number;
  removeNow: number;
  byClass: Record<CherryPhaseId, number>;
};

export function summarizeHarvest(detections: Detection[]): HarvestSummary {
  const byClass: Record<CherryPhaseId, number> = {
    ripe: 0,
    semi_ripe: 0,
    unripe: 0,
    overripe: 0,
    diseased: 0,
  };
  let pickNow = 0;
  let leaveAlone = 0;
  let removeNow = 0;

  for (const item of detections) {
    const meta = getPhaseMeta(item.class_name);
    if (item.class_name in byClass) {
      byClass[item.class_name as CherryPhaseId] += 1;
    }
    if (meta.actionKey === "pick_now") pickNow += 1;
    else if (meta.actionKey === "remove") removeNow += 1;
    else leaveAlone += 1;
  }

  return {
    total: detections.length,
    pickNow,
    leaveAlone,
    removeNow,
    byClass,
  };
}

export function filterDetectionsByView(
  detections: Detection[],
  viewMode: InspectionViewMode,
): Detection[] {
  if (viewMode === "all") return detections;
  return detections.filter((item) => getPhaseMeta(item.class_name).actionKey !== "leave");
}
