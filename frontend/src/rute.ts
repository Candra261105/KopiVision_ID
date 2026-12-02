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
  window.history.pushState({}, "", `${pathname}${hash}`);
  window.dispatchEvent(new Event("popstate"));
}

export function gulirKeBagian(bagian: string): void {
  const target = document.getElementById(bagian);
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}
