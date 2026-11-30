import { describe, expect, it } from "vitest";
import { kePersenKotak } from "./kotakDeteksi";

describe("kePersenKotak", () => {
  it("mempertahankan presisi konversi persentase", () => {
    expect(kePersenKotak({ x1: 0.125, y1: 0.25, x2: 0.625, y2: 0.75 })).toEqual({
      left: "12.5%",
      top: "25%",
      width: "50%",
      height: "50%",
    });
    expect(kePersenKotak({ x1: -0.1, y1: 0.2, x2: 1.2, y2: 0.9 })).toEqual({
      left: "0%",
      top: "20%",
      width: "100%",
      height: "70%",
    });
  });

  it("membulatkan sampai 0,01% dan menolak nilai tak hingga", () => {
    const kotak = kePersenKotak({ x1: 0.12345, y1: Number.NaN, x2: 0.5, y2: 0.5 });
    expect(kotak.left).toBe("12.35%");
    expect(kotak.top).toBe("0%");
  });
});
