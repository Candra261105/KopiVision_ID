import { describe, expect, it } from "vitest";
import { clampProgress, computeParallaxOffset } from "./parallax";

describe("parallax helpers", () => {
  it("computes scroll offset when motion is enabled", () => {
    expect(computeParallaxOffset(200, 0.25, false)).toBe(50);
    expect(computeParallaxOffset(200, -0.15, false)).toBe(-30);
  });

  it("returns zero offset when reduced motion is active", () => {
    expect(computeParallaxOffset(450, 0.4, true)).toBe(0);
  });

  it("clamps section progress between 0 and 1", () => {
    expect(clampProgress(-0.5)).toBe(0);
    expect(clampProgress(0.42)).toBe(0.42);
    expect(clampProgress(1.8)).toBe(1);
  });
});
