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

  it("membuat entrance dan scrub parallax untuk struktur editorial baru", () => {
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
    buatElemen(".eyebrow-kopivision");
    buatElemen(".hero-kopivision h1");
    buatElemen(".hero-kopivision-deskripsi");
    buatElemen(".hero-kopivision-aksi");
    const heroMedia = buatElemen(".hero-editorial-media");
    const imageBack = buatElemen(".hero-editorial-image--back");
    buatElemen(".hero-editorial-image--front");
    buatElemen(".hero-editorial-panel");
    const manifesto = buatElemen(".manifesto-editorial");
    const prosesTrack = buatElemen(".proses-editorial-track");
    buatElemen(".visual-penjelasan-deteksi");
    buatElemen(".kartu-fase");
    buatElemen(".kartu-proses-kopivision");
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
      heroMedia,
      expect.objectContaining({ autoAlpha: 0 }),
      expect.anything(),
    );
    expect(
      konfigurasiTimeline.some(
        (vars) =>
          (vars.scrollTrigger as { trigger?: Element } | undefined)?.trigger ===
          heroMedia,
      ),
    ).toBe(true);
    expect(
      konfigurasiTimeline.some(
        (vars) =>
          (vars.scrollTrigger as { trigger?: Element } | undefined)?.trigger ===
          manifesto,
      ),
    ).toBe(true);
    expect(
      konfigurasiTimeline.some(
        (vars) =>
          (vars.scrollTrigger as { trigger?: Element } | undefined)?.trigger ===
          prosesTrack,
      ),
    ).toBe(true);
    expect(timeline.fromTo).toHaveBeenCalledWith(
      imageBack,
      expect.objectContaining({ y: -18 }),
      expect.objectContaining({ y: 18 }),
    );
  });
});
