import { describe, expect, it } from "vitest";
import {
  computeCardTilt,
  computeHorizontalTrack,
  computeManifestoLitCount,
  computeSectionProgress,
} from "./scrollMotion";

describe("computeSectionProgress", () => {
  it("maps sticky section scroll travel linearly from 0 to 1", () => {
    expect(computeSectionProgress(120, 2400, 800, false)).toBe(0);
    expect(computeSectionProgress(-800, 2400, 800, false)).toBeCloseTo(0.5, 4);
    expect(computeSectionProgress(-1600, 2400, 800, false)).toBe(1);
    expect(computeSectionProgress(-2000, 2400, 800, false)).toBe(1);
  });

  it("guards zero/negative travel or non-finite inputs safely returning 0", () => {
    expect(computeSectionProgress(-100, 600, 800, false)).toBe(0);
    expect(computeSectionProgress(Number.NaN, 2400, 800, false)).toBe(0);
    expect(computeSectionProgress(-100, 2400, 800, true)).toBe(0);
  });
});

describe("computeManifestoLitCount", () => {
  it("scales lit word count progressively and lights all words under reducedMotion", () => {
    expect(computeManifestoLitCount(0, 20, false)).toBe(0);
    expect(computeManifestoLitCount(0.5, 20, false)).toBe(10);
    expect(computeManifestoLitCount(1, 20, false)).toBe(20);
    expect(computeManifestoLitCount(0.1, 20, true)).toBe(20);
  });
});

describe("computeHorizontalTrack", () => {
  it("translates from 0 to -(trackWidth - viewportWidth) and never goes positive", () => {
    expect(computeHorizontalTrack(0, 3200, 1280, false)).toEqual({
      translateX: 0,
      progress: 0,
    });
    expect(computeHorizontalTrack(0.5, 3200, 1280, false)).toEqual({
      translateX: -960,
      progress: 0.5,
    });
    expect(computeHorizontalTrack(1, 3200, 1280, false)).toEqual({
      translateX: -1920,
      progress: 1,
    });
    expect(computeHorizontalTrack(0.8, 900, 1280, false)).toEqual({
      translateX: 0,
      progress: 0.8,
    });
  });

  it("returns neutral zero transform when reducedMotion is true", () => {
    expect(computeHorizontalTrack(0.65, 3200, 1280, true)).toEqual({
      translateX: 0,
      progress: 0,
    });
  });
});

describe("computeCardTilt", () => {
  it("computes subtle tilt and vertical drift and zeroes out when reducedMotion is true", () => {
    const active = computeCardTilt(2, 0.5, 1.8, false);
    expect(typeof active.offsetY).toBe("number");
    expect(Math.abs(active.rotateDeg)).toBeGreaterThan(0);
    expect(computeCardTilt(2, 0.5, 1.8, true)).toEqual({
      offsetY: 0,
      rotateDeg: 0,
    });
  });
});
