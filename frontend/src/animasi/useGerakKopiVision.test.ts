import { describe, expect, it, vi } from "vitest";
import { buatGerakKopiVision, apakahGerakDikurangi } from "./useGerakKopiVision";

describe("gerak KopiVision ID", () => {
  it("menghormati preferensi reduced motion", () => {
    expect(
      apakahGerakDikurangi(() => ({ matches: true }) as MediaQueryList),
    ).toBe(true);
    expect(
      apakahGerakDikurangi(() => ({ matches: false }) as MediaQueryList),
    ).toBe(false);
  });

  it("mengembalikan cleanup yang me-revert context GSAP", () => {
    const revert = vi.fn();
    const timeline = {
      from: vi.fn().mockReturnThis(),
      to: vi.fn().mockReturnThis(),
    };
    const animasi = {
      context: vi.fn((callback: () => void) => {
        callback();
        return { revert };
      }),
      timeline: vi.fn(() => timeline),
      to: vi.fn(),
    };

    const bersihkan = buatGerakKopiVision({} as HTMLElement, animasi);
    bersihkan();

    expect(animasi.context).toHaveBeenCalledTimes(1);
    expect(revert).toHaveBeenCalledTimes(1);
  });
});
