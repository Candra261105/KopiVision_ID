import { describe, expect, it } from "vitest";
import { toCanvasBox, toPercentBox } from "./boxes";

describe("toCanvasBox", () => {
  it("maps normalized coordinates to the displayed image", () => {
    expect(toCanvasBox({ x1: 0.1, y1: 0.2, x2: 0.5, y2: 0.8 }, 1000, 500)).toEqual({
      x: 100,
      y: 100,
      width: 400,
      height: 300,
    });
  });
});

describe("toPercentBox", () => {
  it("maps normalized coordinates to exact CSS percentage bounds", () => {
    expect(toPercentBox({ x1: 0.125, y1: 0.25, x2: 0.625, y2: 0.75 })).toEqual({
      left: "12.5%",
      top: "25%",
      width: "50%",
      height: "50%",
    });
  });

  it("clamps out-of-range coordinates safely within 0%..100%", () => {
    expect(toPercentBox({ x1: -0.1, y1: 0.2, x2: 1.2, y2: 0.9 })).toEqual({
      left: "0%",
      top: "20%",
      width: "100%",
      height: "70%",
    });
  });
});
