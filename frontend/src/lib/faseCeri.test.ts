import { describe, expect, it } from "vitest";
import type { HasilDeteksi } from "../tipe";
import {
  FASE_CERI,
  FOTO_CONTOH,
  ambilInfoFase,
  ringkasPanen,
  saringDeteksi,
} from "./faseCeri";

function buatDeteksi(id: number, className: string, confidence = 0.9): HasilDeteksi {
  return {
    id,
    class_name: className,
    fruit: className,
    confidence,
    box: { x1: 0.1, y1: 0.1, x2: 0.25, y2: 0.25 },
    stage: null,
    stage_available: false,
    review_status: "accepted",
    warnings: [],
    conditions: {},
    crop_image: null,
    color_indicator: null,
  };
}

describe("faseCeri", () => {
  it("menyusun lima fase ceri kopi sesuai urutan fisiologis", () => {
    expect(FASE_CERI.map((fase) => fase.id)).toEqual([
      "unripe",
      "semi_ripe",
      "ripe",
      "overripe",
      "diseased",
    ]);
    expect(FOTO_CONTOH.length).toBeGreaterThanOrEqual(4);
  });

  it("meringkas aksi panen dengan akurat", () => {
    const deteksi = [
      buatDeteksi(1, "ripe"),
      buatDeteksi(2, "semi_ripe"),
      buatDeteksi(3, "unripe"),
      buatDeteksi(4, "overripe"),
      buatDeteksi(5, "diseased"),
    ];

    expect(ringkasPanen(deteksi)).toEqual({
      total: 5,
      petikSekarang: 1,
      biarkan: 2,
      buang: 2,
      perKelas: {
        ripe: 1,
        semi_ripe: 1,
        unripe: 1,
        overripe: 1,
        diseased: 1,
      },
    });
  });

  it("menyaring kelas mentah saat mode panen aktif", () => {
    const deteksi = [
      buatDeteksi(1, "ripe"),
      buatDeteksi(2, "semi_ripe"),
      buatDeteksi(3, "unripe"),
      buatDeteksi(4, "overripe"),
      buatDeteksi(5, "diseased"),
    ];

    expect(saringDeteksi(deteksi, "semua")).toHaveLength(5);
    expect(saringDeteksi(deteksi, "panen").map((item) => item.class_name)).toEqual([
      "ripe",
      "overripe",
      "diseased",
    ]);
  });

  it("menormalkan tanda hubung dan memberi fallback aman untuk kelas asing", () => {
    expect(ambilInfoFase("semi-ripe").id).toBe("semi_ripe");
    const asing = ambilInfoFase("kelas_asing");
    expect(asing.labelId).toBe("Kelas Asing");
    expect(asing.labelAksi).toBe("Tinjau Manual");
  });
});
