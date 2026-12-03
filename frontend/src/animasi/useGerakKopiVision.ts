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
    posisi?: string | number,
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

interface PemicuScroll {
  start: number;
  end: number;
}

function ambilPemicu(timeline: unknown): PemicuScroll | null {
  const pemicu = (timeline as { scrollTrigger?: PemicuScroll } | undefined)?.scrollTrigger;
  if (!pemicu || typeof pemicu.start !== "number" || typeof pemicu.end !== "number") return null;
  return pemicu;
}

/**
 * Memecah satu baris manifesto menjadi <span.manifesto-kata> per kata.
 * Teks polos dipecah di spasi; elemen (mis. <em>) dibungkus utuh satu kata.
 */
function pecahKataManifesto(baris: Element): HTMLElement[] {
  const kata: HTMLElement[] = [];
  const anak = Array.from(baris.childNodes);

  anak.forEach((node) => {
    if (node.nodeType === 3) {
      const teks = node.textContent ?? "";
      if (!teks.trim()) return;
      const fragmen = document.createDocumentFragment();
      teks.split(/(\s+)/).forEach((potongan) => {
        if (!potongan) return;
        if (/^\s+$/.test(potongan)) {
          fragmen.appendChild(document.createTextNode(" "));
          return;
        }
        const span = document.createElement("span");
        span.className = "manifesto-kata";
        span.textContent = potongan;
        fragmen.appendChild(span);
        kata.push(span);
      });
      baris.replaceChild(fragmen, node);
      return;
    }

    if (node.nodeType === 1) {
      const span = document.createElement("span");
      span.className = "manifesto-kata";
      baris.replaceChild(span, node);
      span.appendChild(node);
      kata.push(span);
    }
  });

  return kata;
}

export function buatGerakKopiVision(
  root: HTMLElement,
  mesinOverride: unknown = gsap,
): () => void {
  const bersihEkstra: Array<() => void> = [];

  const mesin = mesinOverride as MesinGerakKopiVision;
  const konteks = mesin.context(() => {
    const heroEyebrow = cari(root, ".eyebrow-kopivision");
    const heroJudul = cari(root, ".hero-kopivision h1");
    const heroDeskripsi = cari(root, ".hero-kopivision-deskripsi");
    const heroAksi = cari(root, ".hero-kopivision-aksi");
    const heroMedia = cari(root, ".hero-editorial-media");
    const heroImageBack = cari(root, ".hero-editorial-image--back");
    const heroImageFront = cari(root, ".hero-editorial-image--front");
    const heroKecil = cari(root, ".hero-editorial-image--kecil");
    const heroPanel = cari(root, ".hero-editorial-media .panel-pratinjau-laporan");
    const heroBijiLapisan = cariSemua(root, ".hero-biji-lapisan");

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
      if (heroKecil) {
        heroParallax.fromTo(heroKecil, { y: 10 }, { y: -26 });
      }
      if (heroPanel) {
        heroParallax.fromTo(heroPanel, { y: 26 }, { y: -20 });
      }
      if (heroBijiLapisan.length > 0) {
        heroBijiLapisan.forEach((lapisan, indeks) => {
          const keAtas = indeks % 2 === 0;
          heroParallax.fromTo(
            lapisan,
            { y: keAtas ? 40 : -34 },
            { y: keAtas ? -46 : 38 },
            keAtas ? 0 : 0.12,
          );
        });
      }
    }

    const manifesto = cari(root, ".manifesto-editorial");
    const manifestoBarisLama = cariSemua(root, ".manifesto-baris");
    if (manifesto) {
      const manifestoJudul = cari(root, ".manifesto-editorial h2");
      const penghitung = cari(root, ".manifesto-penghitung");
      const progresIsi = cari(root, ".manifesto-progres-isi");

      let kata: HTMLElement[] = [];
      if (manifestoJudul && manifestoBarisLama.length > 0) {
        kata = manifestoBarisLama.flatMap((baris) => pecahKataManifesto(baris));
        if (penghitung) {
          penghitung.textContent = `0/${kata.length} KATA`;
        }
      }

      const manifestoTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: manifesto,
          start: "top top",
          end: `+=${Math.max(560, kata.length * 90)}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          onUpdate: (kondisi: { progress: number }) => {
            const sudah = Math.round(kondisi.progress * kata.length);
            if (penghitung) {
              penghitung.textContent = `${sudah}/${kata.length} KATA`;
            }
            if (progresIsi) {
              (progresIsi as HTMLElement).style.transform = `scaleX(${kondisi.progress.toFixed(4)})`;
            }
          },
        },
      });

      if (kata.length > 0) {
        manifestoTimeline.fromTo(
          kata,
          { autoAlpha: 0.14 },
          { autoAlpha: 1, ease: "none", stagger: 1, duration: 1 },
        );
      } else {
        manifestoTimeline.fromTo(
          manifesto,
          { y: 34, autoAlpha: 0.5 },
          { y: 0, autoAlpha: 1 },
        );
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

    const faseSeksi = cari(root, ".seksi-fase");
    const fasePin = cari(root, ".fase-pin");
    const faseViewport = cari(root, ".fase-viewport");
    const faseTrack = cari(root, ".fase-track");
    const faseKartu = cariSemua(root, ".kartu-fase");
    const faseAngka = cari(root, ".fase-progres-angka");

    if (faseSeksi && faseTrack && faseViewport && faseKartu.length > 0) {
      const jarakGulir = () =>
        Math.max(0, faseTrack.scrollWidth - faseViewport.clientWidth);

      const faseTimeline = mesin.timeline({
        scrollTrigger: {
          trigger: faseSeksi,
          pin: fasePin ?? faseSeksi,
          start: "top 110px",
          end: () => `+=${jarakGulir()}`,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (kondisi: { progress: number }) => {
            if (faseAngka) {
              faseAngka.textContent = `${Math.round(kondisi.progress * 100)}%`;
            }
            const tengah = kondisi.progress * (faseKartu.length - 1);
            faseKartu.forEach((kartu, indeks) => {
              const miring = Math.max(
                -4,
                Math.min(4, (indeks - tengah) * -1.8),
              );
              (kartu as HTMLElement).style.setProperty(
                "--fase-miring",
                `${miring.toFixed(2)}deg`,
              );
            });
          },
        },
      });

      faseTimeline.fromTo(
        faseTrack,
        { x: 0 },
        { x: () => -jarakGulir(), ease: "none" },
      );

      const pemicuFase = ambilPemicu(faseTimeline);
      if (pemicuFase) {
        const tanganiKlikKartu = (event: Event) => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const kartu = target.closest(".kartu-fase");
          if (!kartu) return;
          const indeks = faseKartu.indexOf(kartu);
          if (indeks < 0) return;
          const porsi = faseKartu.length > 1 ? indeks / (faseKartu.length - 1) : 0;
          const posisi = pemicuFase.start + (pemicuFase.end - pemicuFase.start) * porsi;
          window.scrollTo({ top: posisi, behavior: "smooth" });
        };
        faseTrack.addEventListener("click", tanganiKlikKartu);
        bersihEkstra.push(() => faseTrack.removeEventListener("click", tanganiKlikKartu));
      }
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

  return () => {
    konteks.revert();
    bersihEkstra.forEach((lepas) => lepas());
    bersihEkstra.length = 0;
  };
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
