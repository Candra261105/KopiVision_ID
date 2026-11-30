import type { InfoModel, PenjelasanAI, ResponsPrediksi } from "./tipe";

const URL_API = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

async function bacaGalat(response: Response): Promise<never> {
  try {
    const body = (await response.json()) as { detail?: string };
    throw new Error(body.detail ?? `Permintaan gagal (${response.status}).`);
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error(`Permintaan gagal (${response.status}).`);
  }
}

export async function ambilInfoModel(signal?: AbortSignal): Promise<InfoModel> {
  const response = await fetch(`${URL_API}/api/model-info`, { signal });
  if (!response.ok) await bacaGalat(response);
  return (await response.json()) as InfoModel;
}

export async function deteksiGambar(file: Blob, signal?: AbortSignal): Promise<ResponsPrediksi> {
  const form = new FormData();
  form.append("file", file, "snapshot.jpg");
  const response = await fetch(`${URL_API}/api/predict/image`, {
    method: "POST",
    body: form,
    signal,
  });
  if (!response.ok) await bacaGalat(response);
  return (await response.json()) as ResponsPrediksi;
}

export async function mintaPenjelasanAI(
  prediksi: ResponsPrediksi,
  signal?: AbortSignal,
): Promise<PenjelasanAI> {
  const response = await fetch(`${URL_API}/api/explain`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ inspection_id: prediksi.inspection_id }),
    signal,
  });
  if (!response.ok) await bacaGalat(response);
  return (await response.json()) as PenjelasanAI;
}
