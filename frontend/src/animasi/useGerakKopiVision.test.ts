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

  it("membuat entrance hero dan scrub parallax untuk struktur referensi baru", () => {
    const elemen = new Map<string, Element>();
    const buatElemen = (selector: string) => {
      const hasil = {} as Element;
      elemen.set(selector, hasil);
      return hasil;
    };
    const root = {
      querySelector: (selector: string) => elemen.get(selector) ?? null,
      querySelectorAll: () => [],
    } as unknown as HTMLElement;
    const heroCopy = buatElemen(".hero-copy");
    const heroMedia = buatElemen(".hero-media");
    const manifesto = buatElemen(".manifesto-editorial");
    const prosesTrack = buatElemen(".proses-editorial-track");

    const timeline = {
      from: vi.fn().mockReturnThis(),
      fromTo: vi.fn().mockReturnThis(),
    };
    const konfigurasiTimeline: Array<Record<string, unknown>> = [];
    const animasi = {
      context: vi.fn((callback: () => void) => {
        callback();
        return { revert: vi.fn() };
      }),
      timeline: vi.fn((vars: Record<string, unknown> = {}) => {
        konfigurasiTimeline.push(vars);
        return timeline;
      }),
    };

    buatGerakKopiVision(root, animasi);

    expect(timeline.from).toHaveBeenCalledWith(
      heroCopy,
      expect.objectContaining({ opacity: expect.any(Number) }),
    );
    expect(timeline.from).toHaveBeenCalledWith(
      heroMedia,
      expect.objectContaining({ y: 34 }),
      0,
    );
    expect(timeline.fromTo).toHaveBeenCalledWith(
      heroMedia,
      expect.objectContaining({ y: 0 }),
      expect.objectContaining({ y: -24 }),
      0,
    );
    for (const target of [heroMedia, manifesto, prosesTrack]) {
      expect(
        konfigurasiTimeline.some(
          (vars) =>
            (vars.scrollTrigger as { trigger?: Element } | undefined)?.trigger === target,
        ),
      ).toBe(true);
    }
  });
});
