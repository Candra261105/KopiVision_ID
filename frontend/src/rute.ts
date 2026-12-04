export type NamaRute = "beranda" | "deteksi";

const AKAR_RUTE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const AKAR_APLIKASI = AKAR_RUTE;

export function judulUntukRute(rute: NamaRute): string {
  return rute === "deteksi"
    ? "Deteksi Buah Kopi — KopiVision ID"
    : "KopiVision ID — Membaca Kematangan Buah Kopi";
}

function pathRelatif(pathname: string): string {
  if (AKAR_RUTE && pathname.startsWith(`${AKAR_RUTE}/`)) {
    return pathname.slice(AKAR_RUTE.length);
  }
  return pathname;
}

export function BacaRute(pathname = window.location.pathname): NamaRute {
  return pathRelatif(pathname) === "/deteksi" ? "deteksi" : "beranda";
}

export function ApakahRuteDikenal(pathname = window.location.pathname): boolean {
  const relatif = pathRelatif(pathname);
  return relatif === "/" || relatif === "/deteksi";
}

export function pindahKeRute(rute: NamaRute, bagian?: string): void {
  const pathname = rute === "deteksi" ? `${AKAR_RUTE}/deteksi` : `${AKAR_RUTE}/`;
  const hash = rute === "beranda" && bagian ? `#${bagian}` : "";
  const tujuan = `${pathname}${hash}`;
  if (`${window.location.pathname}${window.location.hash}` === tujuan) return;
  window.history.pushState({}, "", tujuan);
  window.dispatchEvent(new Event("popstate"));
}

export function gulirKeBagian(bagian: string): void {
  const target = document.getElementById(bagian);
  if (!target) return;

  const kurangiGerak =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: kurangiGerak ? "auto" : "smooth", block: "start" });
}
