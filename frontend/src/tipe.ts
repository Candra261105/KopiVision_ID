export type Kotak = { x1: number; y1: number; x2: number; y2: number };

export type PenilaianKondisi = {
  task: "maturity" | "rot" | "disease" | "grade";
  status: "available" | "review";
  label: string | null;
  label_display: string | null;
  confidence: number | null;
  detail: string;
};

export type IndikatorWarna = {
  hue_segments: Record<string, number>;
  saturation: number;
  value: number;
  status: "available" | "review";
  detail: string;
};

export type HasilDeteksi = {
  id: number;
  class_name: string;
  fruit: string;
  confidence: number;
  box: Kotak;
  stage: string | null;
  stage_available: boolean;
  review_status: "accepted" | "review";
  warnings: string[];
  conditions: Record<string, PenilaianKondisi>;
  crop_image: string | null;
  color_indicator: IndikatorWarna | null;
};

export type LaporanKualitas = {
  width: number;
  height: number;
  brightness: number;
  contrast: number;
  noise: number;
  glare_ratio: number;
  blur_score: number;
  warnings: string[];
};

export type StatusKemampuan = {
  status: "available" | "unavailable" | "review_required" | "rejected" | "blocked";
  detail: string;
};

export type PenjelasanAI = {
  status: "available" | "unavailable" | "error";
  detail: string;
  summary: string;
  recommendations: string[];
  uncertainties: string[];
  disclaimer: string;
};

export type ResponsPrediksi = {
  model_available: boolean;
  mode: "custom" | "demo" | "test" | "unavailable";
  detections: HasilDeteksi[];
  message: string;
  limitation: string;
  original_image: string | null;
  enhanced_image: string | null;
  enhancement_status: "enhanced" | "unchanged";
  enhancement_steps: string[];
  quality: LaporanKualitas | null;
  capabilities: Record<string, StatusKemampuan>;
  recommendations: string[];
  ai: PenjelasanAI | null;
  inspection_id: string | null;
};

export type InfoModel = {
  name: string;
  mode: string;
  model_available: boolean;
  classes: string[];
  stage_classes: string[];
  limitation: string;
};
