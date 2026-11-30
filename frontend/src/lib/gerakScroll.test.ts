import { describe, expect, it } from "vitest";
import {
  hitungGeserParalaks,
  hitungJalurHorizontal,
  hitungKataMenyala,
  hitungMiringKartu,
  hitungProgresBagian,
} from "./gerakScroll";

describe("gerakScroll", () => {
  it("menghitung geser paralaks dan menghormati reducedMotion", () => {
    expect(hitungGeserParalaks(200, 0.25, false)).toBe(50);
    expect(hitungGeserParalaks(450, 0.4, true)).toBe(0);
  });

  it("menghitung progres bagian, kata menyala, jalur horizontal, dan kemiringan kartu", () => {
    expect(hitungProgresBagian(-800, 2400, 800, false)).toBeCloseTo(0.5, 4);
    expect(hitungKataMenyala(0.5, 20, false)).toBe(10);
    expect(hitungJalurHorizontal(1, 1200, 800, false)).toEqual({
      translateX: -400,
      progress: 1,
    });
    expect(hitungMiringKartu(0, 0, 8, true)).toEqual({
      offsetY: 0,
      rotateDeg: 0,
    });
  });
});
