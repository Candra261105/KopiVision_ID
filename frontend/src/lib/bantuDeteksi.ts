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
