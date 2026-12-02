export type NamaRute = "beranda" | "deteksi";

export function BacaRute(pathname = window.location.pathname): NamaRute {
  return pathname === "/deteksi" ? "deteksi" : "beranda";
}

export function pindahKeRute(rute: NamaRute, bagian?: string): void {
  const pathname = rute === "deteksi" ? "/deteksi" : "/";
  const hash = rute === "beranda" && bagian ? `#${bagian}` : "";
  window.history.pushState({}, "", `${pathname}${hash}`);
  window.dispatchEvent(new Event("popstate"));
}
