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
  orbGradient: string;
  description: string;
  harvestNote: string;
};

export const CHERRY_PHASES: readonly CherryPhaseMeta[] = [
  {
    id: "unripe",
    index: "01",
    labelId: "Mentah",
    labelEn: "UNRIPE",
    actionKey: "leave",
    actionLabel: "Biarkan Matang",
    colorHex: "#F97316",
    orbGradient: "radial-gradient(circle at 34% 28%, #86B049 0%, #3E6B2C 68%, #1D3515 100%)",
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
    orbGradient: "radial-gradient(circle at 34% 28%, #F4B942 0%, #C86D1F 68%, #632D0C 100%)",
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
    orbGradient: "radial-gradient(circle at 34% 28%, #E14B4B 0%, #9E1B1E 68%, #47090B 100%)",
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
    orbGradient: "radial-gradient(circle at 34% 28%, #9D2B38 0%, #4E111A 68%, #22060A 100%)",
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
    orbGradient: "radial-gradient(circle at 34% 28%, #9F6FB8 0%, #4F315B 68%, #201225 100%)",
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
    labelId: normalized
      .split("_")
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ") || "Objek",
    labelEn: normalized.toUpperCase(),
    actionKey: "leave",
    actionLabel: "Tinjau Manual",
    colorHex: "#C9A24D",
    orbGradient: "radial-gradient(circle at 34% 28%, #C9A24D 0%, #6E5320 100%)",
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
