export type NamaRute = "beranda" | "deteksi";

export function BacaRute(pathname = window.location.pathname): NamaRute {
  return pathname === "/deteksi" ? "deteksi" : "beranda";
}

export function pindahKeRute(rute: NamaRute): void {
  const pathname = rute === "deteksi" ? "/deteksi" : "/";
  window.history.pushState({}, "", pathname);
  window.dispatchEvent(new Event("popstate"));
}
