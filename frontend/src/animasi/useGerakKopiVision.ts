import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GarisWaktuGerak {
  from(target: unknown, vars: Record<string, unknown>, posisi?: string): GarisWaktuGerak;
  fromTo(
    target: unknown,
    dari: Record<string, unknown>,
    ke: Record<string, unknown>,
  ): GarisWaktuGerak;
}

export interface MesinGerakKopiVision {
  context(callback: () => void, scope?: unknown): { revert: () => void };
  timeline(vars?: Record<string, unknown>): GarisWaktuGerak;
}

type PembacaMedia = (query: string) => Pick<MediaQueryList, "matches">;

export function apakahGerakDikurangi(pembaca?: PembacaMedia): boolean {
  if (!pembaca && typeof window === "undefined") return true;
  const bacaMedia = pembaca ?? ((query: string) => window.matchMedia(query));
  return bacaMedia("(prefers-reduced-motion: reduce)").matches;
}

function cari(root: HTMLElement, selector: string): Element | null {
  if (typeof root.querySelector !== "function") return null;
  return root.querySelector(selector);
}

function cariSemua(root: HTMLElement, selector: string): Element[] {
  if (typeof root.querySelectorAll !== "function") return [];
  return Array.from(root.querySelectorAll(selector));
}

export function buatGerakKopiVision(
  root: HTMLElement,
  mesinOverride: unknown = gsap,
): () => void {
  const mesin = mesinOverride as MesinGerakKopiVision;
  const konteks = mesin.context(() => {
    const heroEyebrow = cari(root, ".eyebrow-kopivision");
    const heroJudul = cari(root, ".hero-kopivision h1");
    const heroDeskripsi = cari(root, ".hero-kopivision-deskripsi");
    const heroAksi = cari(root, ".hero-kopivision-aksi");
    const heroVisual = cari(root, ".hero-kopivision-latar");
    const heroMedia = cari(root, ".hero-editorial-media");
    const heroImageBack = cari(root, ".hero-editorial-image--back");
    const heroImageFront = cari(root, ".hero-editorial-image--front");
    const heroPanel = cari(root, ".hero-editorial-panel");

    const hero = mesin.timeline({ defaults: { ease: "power3.out" } });
    if (heroEyebrow) hero.from(heroEyebrow, { autoAlpha: 0, y: 16, duration: 0.48 });
    if (heroJudul) hero.from(heroJudul, { autoAlpha: 0, y: 24, duration: 0.72 }, "-=0.25");
    if (heroDeskripsi) hero.from(heroDeskripsi, { autoAlpha: 0, y: 16, duration: 0.52 }, "-=0.34");
    if (heroAksi) hero.from(heroAksi, { autoAlpha: 0, y: 12, duration: 0.42 }, "-=0.24");
    if (heroVisual) hero.from(heroVisual, { scale: 1.04, duration: 1.25, ease: "power2.out" }, "-=0.76");
    if (heroMedia) hero.from(heroMedia, { autoAlpha: 0, y: 28, duration: 0.72 }, "-=0.62");
    if (heroPanel) hero.from(heroPanel, { autoAlpha: 0, y: 18, duration: 0.48 }, "-=0.3");

    if (heroMedia) {
      const heroParallax = mesin.timeline({
        scrollTrigger: {
          trigger: heroMedia,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      if (heroImageBack) {
        heroParallax.fromTo(heroImageBack, { y: -18 }, { y: 18 });
      }
      if (heroImageFront) {
        heroParallax.fromTo(heroImageFront, { y: 18 }, { y: -12 });
      }
      if (heroPanel) {
        heroParallax.fromTo(heroPanel, { y: 22 }, { y: -18 });
      }
    }

    const manifesto = cari(root, ".manifesto-editorial");
    if (manifesto) {
      const manifestoTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: manifesto,
          start: "top 78%",
          end: "center 42%",
          scrub: 0.65,
        },
      });
      manifestoTimeline.fromTo(manifesto, { y: 34, autoAlpha: 0.56 }, { y: 0, autoAlpha: 1 });
    }

    const prosesTrack = cari(root, ".proses-editorial-track");
    if (prosesTrack) {
      const prosesEditorialTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: prosesTrack,
          start: "top 82%",
          end: "bottom 48%",
          scrub: 0.7,
        },
      });
      prosesEditorialTimeline.fromTo(prosesTrack, { x: 42, autoAlpha: 0.62 }, { x: 0, autoAlpha: 1 });
    }

    const panelDeteksi = cari(root, ".visual-penjelasan-deteksi");
    if (panelDeteksi) {
      const panelTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: panelDeteksi,
          start: "top 82%",
          end: "bottom 38%",
          scrub: 0.7,
        },
      });
      panelTimeline.fromTo(
        panelDeteksi,
        { y: 28, rotate: -1.2, autoAlpha: 0.72 },
        { y: 0, rotate: 0, autoAlpha: 1 },
      );
    }

    const fase = cariSemua(root, ".kartu-fase");
    if (fase.length > 0) {
      const faseTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: fase[0],
          start: "top 86%",
          end: "bottom 54%",
          scrub: 0.5,
        },
      });
      faseTimeline.fromTo(fase, { y: 18, autoAlpha: 0.55 }, { y: 0, autoAlpha: 1 });
    }

    const proses = cariSemua(root, ".kartu-proses-kopivision");
    if (proses.length > 0) {
      const prosesTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: proses[0],
          start: "top 84%",
          end: "bottom 52%",
          scrub: 0.55,
        },
      });
      prosesTimeline.fromTo(proses, { y: 20, autoAlpha: 0.5 }, { y: 0, autoAlpha: 1 });
    }
  }, root);

  return () => konteks.revert();
}

export function useGerakKopiVision(
  rootRef: React.RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === "undefined" || apakahGerakDikurangi()) return;
    return buatGerakKopiVision(root);
  }, [rootRef]);
}
