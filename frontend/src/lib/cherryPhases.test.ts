import { describe, expect, it } from "vitest";
import type { Detection } from "../types";
import {
  CHERRY_PHASES,
  CHERRY_SAMPLE_PHOTOS,
  filterDetectionsByView,
  getPhaseMeta,
  summarizeHarvest,
} from "./cherryPhases";

function makeDetection(id: number, className: string, confidence = 0.9): Detection {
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

describe("cherryPhases", () => {
  it("defines all five CherryPicker classes in physiological order", () => {
    expect(CHERRY_PHASES.map((phase) => phase.id)).toEqual([
      "unripe",
      "semi_ripe",
      "ripe",
      "overripe",
      "diseased",
    ]);
  });

  it("summarizes harvest actions accurately", () => {
    const detections = [
      makeDetection(1, "ripe"),
      makeDetection(2, "ripe"),
      makeDetection(3, "semi_ripe"),
      makeDetection(4, "unripe"),
      makeDetection(5, "overripe"),
      makeDetection(6, "diseased"),
    ];

    expect(summarizeHarvest(detections)).toEqual({
      total: 6,
      pickNow: 2,
      leaveAlone: 2,
      removeNow: 2,
      byClass: {
        ripe: 2,
        semi_ripe: 1,
        unripe: 1,
        overripe: 1,
        diseased: 1,
      },
    });
  });

  it("filters out leave-alone cherries in action view mode", () => {
    const detections = [
      makeDetection(1, "ripe"),
      makeDetection(2, "semi_ripe"),
      makeDetection(3, "unripe"),
      makeDetection(4, "overripe"),
      makeDetection(5, "diseased"),
    ];

    expect(filterDetectionsByView(detections, "all")).toHaveLength(5);
    expect(filterDetectionsByView(detections, "action").map((d) => d.class_name)).toEqual([
      "ripe",
      "overripe",
      "diseased",
    ]);
  });

  it("falls back safely for unknown class names", () => {
    const fallback = getPhaseMeta("unknown_class");
    expect(fallback.labelId).toBe("Unknown Class");
    expect(fallback.actionKey).toBe("leave");
    expect(fallback.imageUrl).toMatch(/^\/media\/phases\//);
  });

  it("maps every cherry phase to a local real photograph and exposes sample test photos", () => {
    for (const phase of CHERRY_PHASES) {
      expect(phase.imageUrl).toBe(`/media/phases/${phase.id}.jpg`);
      expect(phase.imageAlt.length).toBeGreaterThan(8);
    }
    expect(CHERRY_SAMPLE_PHOTOS.length).toBeGreaterThanOrEqual(4);
    for (const sample of CHERRY_SAMPLE_PHOTOS) {
      expect(sample.url).toMatch(/^\/media\/samples\/.+\.jpg$/);
      expect(sample.label.length).toBeGreaterThan(3);
    }
  });
});
