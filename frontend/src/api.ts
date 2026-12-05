import { Client } from "@gradio/client";
import type {
  KodeKelasKematangan,
  MetodeDenoise,
  ResponsDeteksi,
} from "./tipe";

const URL_API = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const ID_SPACE_HF = "monikahung/kopivision-id";

export const WARNA_KELAS: Record<KodeKelasKematangan, string> = {
  unripe: "rgb(46, 204, 113)",
  semi_ripe: "rgb(241, 196, 15)",
  ripe: "rgb(231, 76, 60)",
  overripe: "rgb(142, 68, 173)",
  dry: "rgb(90, 90, 90)",
};

export const LABEL_SINGKAT_KELAS: Record<KodeKelasKematangan, string> = {
  unripe: "Mentah",
  semi_ripe: "Setengah Matang",
  ripe: "Matang",
  overripe: "Lewat Matang",
  dry: "Kering / Cacat",
};

export function ambilLabelSingkat(kode: KodeKelasKematangan): string {
  return LABEL_SINGKAT_KELAS[kode];
}

async function bacaGalat(respons: Response): Promise<never> {
  try {
    const isi = (await respons.json()) as { detail?: string };
    throw new Error(isi.detail || `Permintaan gagal (${respons.status}).`);
  } catch (err) {
    if (err instanceof Error && err.message) {
      throw err;
    }
    throw new Error(`Permintaan gagal (${respons.status}).`);
  }
}

function sedangDiHuggingFace(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return (
    window.location.protocol === "srcdoc:" ||
    host.endsWith(".hf.space") ||
    host.endsWith("huggingface.co")
  );
}

export async function deteksiGambar(
  berkas: Blob,
  metodeDenoise: MetodeDenoise = "median",
  namaBerkas = "buah-kopi.jpg",
  signal?: AbortSignal,
): Promise<ResponsDeteksi> {
  if (sedangDiHuggingFace()) {
    const nama = berkas instanceof File && berkas.name ? berkas.name : namaBerkas;
    const fileKirim =
      berkas instanceof File
        ? berkas
        : new File([berkas], nama, { type: berkas.type || "image/jpeg" });

    const client = await Client.connect(ID_SPACE_HF);
    const hasil = await client.predict("/deteksi_kopi", {
      path_gambar: fileKirim,
      metode_denoise: metodeDenoise,
    });

    const teksJson = (hasil.data as string[])[0];
    const data = JSON.parse(teksJson) as ResponsDeteksi & { error?: string };
    if (data.error) {
      throw new Error(data.error);
    }
    return data;
  }

  const formulir = new FormData();
  const nama = berkas instanceof File && berkas.name ? berkas.name : namaBerkas;
  formulir.append("gambar", berkas, nama);
  formulir.append("metode_denoise", metodeDenoise);

  const respons = await fetch(`${URL_API}/api/deteksi-gambar`, {
    method: "POST",
    body: formulir,
    signal,
  });

  if (!respons.ok) {
    await bacaGalat(respons);
  }

  return (await respons.json()) as ResponsDeteksi;
}
