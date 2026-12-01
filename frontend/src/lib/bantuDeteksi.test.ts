import { describe, expect, it } from "vitest";
import {
  bentukTitikSvg,
  hitungRingkasanKelas,
  hitungTitikTengah,
} from "./bantuDeteksi";
import type { ObjekKopi } from "../tipe";

const CONTOH_OBJEK: ObjekKopi[] = [
  {
    id: 1,
    objek: "Kopi",
    confidence_pct: 97.0,
    hasil_deteksi: {
      RGB: {
        persentase: { unripe: 10, semi_ripe: 10, ripe: 10, overripe: 10, dry: 60 },
        kategori_akhir: "Kering / Cacat (Dry)",
        kelas_kode: "dry",
      },
      HSV: {
        persentase: { unripe: 70, semi_ripe: 10, ripe: 5, overripe: 5, dry: 10 },
        kategori_akhir: "Mentah (Unripe)",
        kelas_kode: "unripe",
      },
      CIELAB: {
        persentase: { unripe: 72, semi_ripe: 8, ripe: 5, overripe: 5, dry: 10 },
        kategori_akhir: "Mentah (Unripe)",
        kelas_kode: "unripe",
      },
    },
    keterangan_objek: ["Objek utuh & terpisah jelas"],
    verifikasi_pengguna: "Perlu verifikasi lanjutan oleh pengguna",
    ukuran_citra: { width: 640, height: 640 },
    poligon: [
      [10, 20],
      [30, 20],
      [30, 40],
      [10, 40],
    ],
  },
  {
    id: 2,
    objek: "Kopi",
    confidence_pct: 89.5,
    hasil_deteksi: {
      RGB: {
        persentase: { unripe: 5, semi_ripe: 10, ripe: 75, overripe: 5, dry: 5 },
        kategori_akhir: "Matang (Ripe)",
        kelas_kode: "ripe",
      },
      HSV: {
        persentase: { unripe: 5, semi_ripe: 10, ripe: 75, overripe: 5, dry: 5 },
        kategori_akhir: "Matang (Ripe)",
        kelas_kode: "ripe",
      },
      CIELAB: {
        persentase: { unripe: 5, semi_ripe: 10, ripe: 75, overripe: 5, dry: 5 },
        kategori_akhir: "Matang (Ripe)",
        kelas_kode: "ripe",
      },
    },
    keterangan_objek: ["Objek menyentuh tepi"],
    verifikasi_pengguna: "Perlu verifikasi lanjutan oleh pengguna",
    ukuran_citra: { width: 640, height: 640 },
    poligon: [
      [100, 100],
      [120, 100],
      [110, 130],
    ],
  },
];

describe("bantuDeteksi", () => {
  it("menghitung ringkasan jumlah buah per kelas sesuai ruang warna", () => {
    const ringkasanRgb = hitungRingkasanKelas(CONTOH_OBJEK, "RGB");
    expect(ringkasanRgb).toEqual({
      unripe: 0,
      semi_ripe: 0,
      ripe: 1,
      overripe: 0,
      dry: 1,
    });

    const ringkasanHsv = hitungRingkasanKelas(CONTOH_OBJEK, "HSV");
    expect(ringkasanHsv).toEqual({
      unripe: 1,
      semi_ripe: 0,
      ripe: 1,
      overripe: 0,
      dry: 0,
    });
  });

  it("mengonversi array poligon menjadi string titik SVG", () => {
    expect(bentukTitikSvg(CONTOH_OBJEK[0].poligon)).toBe("10,20 30,20 30,40 10,40");
    expect(bentukTitikSvg([])).toBe("");
  });

  it("menghitung titik tengah poligon dan aman untuk poligon kosong", () => {
    expect(hitungTitikTengah(CONTOH_OBJEK[0].poligon)).toEqual({ x: 20, y: 30 });
    expect(hitungTitikTengah([])).toEqual({ x: 0, y: 0 });
  });
});
