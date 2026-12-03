import { describe, expect, it } from "vitest";
import { DAFTAR_NAVIGASI, KEUNGGULAN_HERO, NAMA_MEREK } from "./kontenFruitscan";

describe("identitas KopiVision ID", () => {
  it("memakai nama brand KopiVision dan tidak membawa label sample lama", () => {
    const teksNavigasi = DAFTAR_NAVIGASI.map((item) => `${item.id} ${item.label}`).join(" ");
    expect(NAMA_MEREK).toBe("KopiVision ID");
    expect(teksNavigasi).not.toContain("FRUITSCAN");
    expect(teksNavigasi).not.toMatch(/Contoh [1-4]/);
  });

  it("menyediakan anchor yang mengikuti struktur editorial landing", () => {
    expect(DAFTAR_NAVIGASI.map((item) => item.id)).toEqual([
      "beranda",
      "jenis-buah",
      "proses",
      "fase-kopi",
      "deteksi",
      "tentang-kami",
    ]);
    expect(DAFTAR_NAVIGASI.map((item) => item.label)).toEqual([
      "Beranda",
      "Cerita Kopi",
      "Proses",
      "Fase Kematangan",
      "Deteksi",
      "Tentang Kami",
    ]);
  });

  it("tidak menyimpan klaim akurasi unsupported pada konten landing", () => {
    const teksKeunggulan = KEUNGGULAN_HERO.map((item) => `${item.baris1} ${item.baris2}`).join(" ");

    expect(teksKeunggulan).not.toMatch(/akurasi|confidence|\d+%/i);
  });
});
