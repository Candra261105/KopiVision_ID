import type {
  KodeKelasKematangan,
  MetodeDenoise,
  ResponsDeteksi,
} from "./tipe";

const URL_API = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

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

export async function deteksiGambar(
  berkas: Blob,
  metodeDenoise: MetodeDenoise = "median",
  namaBerkas = "buah-kopi.jpg",
  signal?: AbortSignal,
): Promise<ResponsDeteksi> {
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

export async function deteksiDariUrlContoh(
  urlGambar: string,
  namaBerkas: string,
  metodeDenoise: MetodeDenoise = "median",
  signal?: AbortSignal,
): Promise<ResponsDeteksi> {
  const responsGambar = await fetch(urlGambar, { signal });
  if (!responsGambar.ok) {
    throw new Error(`Gagal memuat foto contoh (${responsGambar.status}).`);
  }
  const blob = await responsGambar.blob();
  const berkas = new File([blob], namaBerkas, {
    type: blob.type || "image/jpeg",
  });
  return deteksiGambar(berkas, metodeDenoise, namaBerkas, signal);
}
