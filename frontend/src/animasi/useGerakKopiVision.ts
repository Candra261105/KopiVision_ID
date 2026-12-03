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
    const heroMedia = cari(root, ".hero-editorial-media");
    const heroImageBack = cari(root, ".hero-editorial-image--back");
    const heroImageFront = cari(root, ".hero-editorial-image--front");
    const heroPanel = cari(root, ".hero-editorial-media .panel-pratinjau-laporan");

    const hero = mesin.timeline({ defaults: { ease: "power3.out" } });
    if (heroEyebrow) hero.from(heroEyebrow, { autoAlpha: 0, y: 16, duration: 0.48 });
    if (heroJudul) hero.from(heroJudul, { autoAlpha: 0, y: 26, duration: 0.78 }, "-=0.26");
    if (heroDeskripsi) hero.from(heroDeskripsi, { autoAlpha: 0, y: 18, duration: 0.52 }, "-=0.36");
    if (heroAksi) hero.from(heroAksi, { autoAlpha: 0, y: 12, duration: 0.42 }, "-=0.26");
    if (heroMedia) hero.from(heroMedia, { autoAlpha: 0, y: 34, duration: 0.8 }, "-=0.58");
    if (heroPanel) hero.from(heroPanel, { autoAlpha: 0, y: 18, duration: 0.5 }, "-=0.42");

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
        heroParallax.fromTo(heroImageBack, { y: -22 }, { y: 22 });
      }
      if (heroImageFront) {
        heroParallax.fromTo(heroImageFront, { y: 24 }, { y: -16 });
      }
      if (heroPanel) {
        heroParallax.fromTo(heroPanel, { y: 26 }, { y: -20 });
      }
    }

    const manifesto = cari(root, ".manifesto-editorial");
    const manifestoBaris = cariSemua(root, ".manifesto-baris");
    if (manifesto) {
      const manifestoTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: manifesto,
          start: "top 80%",
          end: "center 44%",
          scrub: 0.65,
        },
      });
      if (manifestoBaris.length > 0) {
        manifestoTimeline.fromTo(
          manifestoBaris,
          { y: 52, autoAlpha: 0.3 },
          { y: 0, autoAlpha: 1, stagger: 0.12 },
        );
      } else {
        manifestoTimeline.fromTo(manifesto, { y: 34, autoAlpha: 0.5 }, { y: 0, autoAlpha: 1 });
      }
    }

    const prosesTrack = cari(root, ".proses-editorial-track");
    const prosesKartu = cariSemua(root, ".kartu-proses-kopivision");
    if (prosesTrack) {
      const prosesTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: prosesTrack,
          start: "top 84%",
          end: "bottom 52%",
          scrub: 0.6,
        },
      });
      if (prosesKartu.length > 0) {
        prosesTimeline.fromTo(
          prosesKartu,
          { y: 26, autoAlpha: 0.45 },
          { y: 0, autoAlpha: 1, stagger: 0.1 },
        );
      }
    }

    const panelDeteksi = cari(root, ".showcase-deteksi-media");
    if (panelDeteksi) {
      const panelTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: panelDeteksi,
          start: "top 84%",
          end: "bottom 40%",
          scrub: 0.7,
        },
      });
      panelTimeline.fromTo(
        panelDeteksi,
        { y: 34, rotate: -1.4, autoAlpha: 0.66 },
        { y: 0, rotate: 0, autoAlpha: 1 },
      );
    }

    const fase = cariSemua(root, ".kartu-fase");
    if (fase.length > 0) {
      const faseTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: fase[0],
          start: "top 88%",
          end: "bottom 56%",
          scrub: 0.5,
        },
      });
      faseTimeline.fromTo(
        fase,
        { y: 20, autoAlpha: 0.5 },
        { y: 0, autoAlpha: 1, stagger: 0.08 },
      );
    }

    const anggota = cariSemua(root, ".kartu-anggota");
    const seksiAnggota = cari(root, ".seksi-kelompok");
    if (seksiAnggota && anggota.length > 0) {
      const anggotaTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: seksiAnggota,
          start: "top 82%",
          end: "bottom 62%",
          scrub: 0.55,
        },
      });
      anggotaTimeline.fromTo(
        anggota,
        { y: 30, autoAlpha: 0.4 },
        { y: 0, autoAlpha: 1, stagger: 0.09 },
      );
    }

    const footerCta = cari(root, ".footer-cta h2");
    if (footerCta) {
      const footerTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: footerCta,
          start: "top 88%",
          end: "bottom 58%",
          scrub: 0.5,
        },
      });
      footerTimeline.fromTo(footerCta, { y: 48, autoAlpha: 0.42 }, { y: 0, autoAlpha: 1 });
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

    const bersihkan = buatGerakKopiVision(root);
    const segarkan = () => ScrollTrigger.refresh();
    window.addEventListener("load", segarkan, { once: true });

    return () => {
      window.removeEventListener("load", segarkan);
      bersihkan();
    };
  }, [rootRef]);
}
