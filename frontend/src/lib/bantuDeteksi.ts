import type { KodeKelasKematangan, ObjekKopi, RuangWarna } from "../tipe";

export function hitungRingkasanKelas(
  daftarObjek: ObjekKopi[],
  ruangWarna: RuangWarna,
): Record<KodeKelasKematangan, number> {
  const ringkasan: Record<KodeKelasKematangan, number> = {
    unripe: 0,
    semi_ripe: 0,
    ripe: 0,
    overripe: 0,
    dry: 0,
  };

  for (const objek of daftarObjek) {
    const kelas = objek.hasil_deteksi[ruangWarna].kelas_kode;
    ringkasan[kelas] += 1;
  }

  return ringkasan;
}

export function bentukTitikSvg(poligon: [number, number][]): string {
  if (poligon.length === 0) return "";
  return poligon.map(([x, y]) => `${x},${y}`).join(" ");
}

export function hitungTitikTengah(poligon: [number, number][]): { x: number; y: number } {
  if (poligon.length === 0) return { x: 0, y: 0 };

  let totalX = 0;
  let totalY = 0;
  for (const [x, y] of poligon) {
    totalX += x;
    totalY += y;
  }

  return {
    x: Number((totalX / poligon.length).toFixed(1)),
    y: Number((totalY / poligon.length).toFixed(1)),
  };
}

// Point-in-polygon (ray casting). Klik di SELURUH area buah, bukan hanya tepi.
export function titikDalamPoligon(
  x: number,
  y: number,
  poligon: [number, number][],
): boolean {
  if (poligon.length < 3) return false;
  let dalam = false;
  for (let i = 0, j = poligon.length - 1; i < poligon.length; j = i, i += 1) {
    const [xi, yi] = poligon[i];
    const [xj, yj] = poligon[j];
    const perpotongan =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (perpotongan) dalam = !dalam;
  }
  return dalam;
}

// Cari id buah yang memuat titik. Kembalikan null kalau di luar buah.
export function cariIdBuahPadaTitik(
  x: number,
  y: number,
  daftarObjek: ObjekKopi[],
): number | null {
  // Buah kecil di atas buah besar menang; periksa id terbesar dulu.
  const urut = [...daftarObjek].sort((a, b) => b.id - a.id);
  for (const objek of urut) {
    if (titikDalamPoligon(x, y, objek.poligon)) return objek.id;
  }
  return null;
}
