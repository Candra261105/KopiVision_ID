export type NamaRute = "beranda" | "deteksi";

export function judulUntukRute(rute: NamaRute): string {
  return rute === "deteksi"
    ? "Deteksi Buah Kopi — KopiVision ID"
    : "KopiVision ID — Membaca Kematangan Buah Kopi";
}

export function BacaRute(pathname = window.location.pathname): NamaRute {
  return pathname === "/deteksi" ? "deteksi" : "beranda";
}

export function pindahKeRute(rute: NamaRute, bagian?: string): void {
  const pathname = rute === "deteksi" ? "/deteksi" : "/";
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
