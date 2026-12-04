import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GarisWaktuGerak {
  from(target: unknown, vars: Record<string, unknown>, posisi?: string | number): GarisWaktuGerak;
  fromTo(target: unknown, dari: Record<string, unknown>, ke: Record<string, unknown>, posisi?: string | number): GarisWaktuGerak;
  scrollTrigger?: { start: number; end: number };
  paused?: (value: boolean) => unknown;
}
export interface MesinGerakKopiVision {
  context(callback: () => void, scope?: unknown): { revert: () => void };
  timeline(vars?: Record<string, unknown>): GarisWaktuGerak;
}

type PembacaMedia = (query: string) => Pick<MediaQueryList, "matches">;
export function apakahGerakDikurangi(pembaca?: PembacaMedia): boolean {
  if (!pembaca && typeof window === "undefined") return true;
  return (pembaca ?? ((q) => window.matchMedia(q)))("(prefers-reduced-motion: reduce)").matches;
}

function cari(root: HTMLElement, selector: string): HTMLElement | null {
  return root.querySelector?.<HTMLElement>(selector) ?? null;
}
function cariSemua(root: HTMLElement, selector: string): HTMLElement[] {
  return Array.from(root.querySelectorAll?.<HTMLElement>(selector) ?? []);
}

export function buatGerakKopiVision(root: HTMLElement, mesinOverride: unknown = gsap): () => void {
  const mesin = mesinOverride as MesinGerakKopiVision;
  const lepas: Array<() => void> = [];
  const layarLapang = typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1000px) and (min-height: 680px)").matches;
  const tinggiKepala = () => typeof document === "undefined" ? 112 :
    document.querySelector<HTMLElement>(".kepala-situs")?.offsetHeight ?? 112;

  const konteks = mesin.context(() => {
    const heroJudul = cari(root, ".hero-copy");
    const heroMedia = cari(root, ".hero-media");
    const awal = mesin.timeline({ defaults: { ease: "power3.out", duration: .7 } });
    if (heroJudul) awal.from(heroJudul, { y: 26, opacity: .001 });
    if (heroMedia) awal.from(heroMedia, { y: 34, opacity: .001, scale: .985 }, 0);
    const hiasan = cariSemua(root, ".hero-biji-lapisan");
    if (hiasan.length) awal.from(hiasan, { yPercent: 30, opacity: 0, stagger: .07 }, .15);

    if (heroMedia) {
      const gerak = mesin.timeline({
        scrollTrigger: { trigger: heroMedia, start: "top bottom", end: "bottom top", scrub: .5 },
        defaults: { ease: "none" },
      });
      hiasan.forEach((biji, indeks) => {
        gerak.fromTo(biji, { y: 18 }, { y: indeks % 2 ? -90 : -140, ease: "none" }, 0);
      });
      gerak.fromTo(heroMedia, { y: 0 }, { y: -24, ease: "none" }, 0);
    }

    const manifesto = cari(root, ".manifesto-editorial");
    const kata = cariSemua(root, ".manifesto-kata");
    if (manifesto) {
      const gerak = mesin.timeline({
        scrollTrigger: {
          trigger: manifesto,
          start: layarLapang ? () => `top ${tinggiKepala()}px` : "top 78%",
          end: layarLapang ? () => `+=${Math.max(420, kata.length * 26)}` : "bottom 60%",
          pin: layarLapang,
          pinSpacing: true,
          scrub: .4,
          invalidateOnRefresh: true,
        },
      });
      if (kata.length) gerak.fromTo(kata, { opacity: .16 }, { opacity: 1, stagger: 1, duration: .85, ease: "none" });
      else gerak.fromTo(manifesto, { opacity: .6 }, { opacity: 1 });
    }

    /** Track horizontal yang bergerak mengikuti scroll lalu di-pin. */
    function pasangTrackHorizontal(opsi: {
      seksi: string;
      panggung: string;
      viewport: string;
      track: string;
      kartu: string;
      angka?: string;
      total?: string;
      labelKartu: string;
      geserTambahan?: number;
    }) {
      const seksi = cari(root, opsi.seksi);
      const panggung = cari(root, opsi.panggung);
      const viewport = cari(root, opsi.viewport);
      const track = cari(root, opsi.track);
      const kartu = cariSemua(root, opsi.kartu);
      const angka = opsi.angka ? cari(root, opsi.angka) : null;
      if (!seksi || !panggung || !viewport || !track || !kartu.length) return;

      const jarak = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const perbarui = (progress: number) => {
        if (angka) {
          const total = opsi.total ?? String(kartu.length).padStart(2, "0");
          angka.textContent = `${String(1 + Math.round(progress * (kartu.length - 1))).padStart(2, "0")} / ${total}`;
        }
      };
      let gerak: GarisWaktuGerak | undefined;
      if (layarLapang && jarak() > 0) {
        viewport.dataset.gulir = "terpin";
        gerak = mesin.timeline({
          scrollTrigger: {
            trigger: seksi,
            pin: panggung,
            start: () => `top ${tinggiKepala()}px`,
            end: () => `+=${jarak() + (opsi.geserTambahan ?? 0)}`,
            scrub: .55,
            invalidateOnRefresh: true,
            onUpdate: ({ progress }: { progress: number }) => perbarui(progress),
          },
        });
        gerak.fromTo(track, { x: 0 }, { x: () => -jarak(), ease: "none" });
      }

      const saatKlik = (event: Event) => {
        const target = event.target;
        if (!(target instanceof Element) || !target.closest(opsi.labelKartu)) return;
        const el = target.closest<HTMLElement>(opsi.kartu);
        if (!el) return;
        const tujuan = Math.max(0, Math.min(jarak(), el.offsetLeft + el.offsetWidth / 2 - viewport.clientWidth / 2));
        const pemicu = gerak?.scrollTrigger;
        const behavior = event.type === "focusin" ? "instant" : "smooth";
        if (pemicu) {
          viewport.scrollLeft = 0;
          window.scrollTo({
            top: pemicu.start + (tujuan / Math.max(1, jarak())) * (pemicu.end - pemicu.start),
            behavior,
          });
        } else viewport.scrollTo({ left: tujuan, behavior });
      };
      const saatGulir = () => perbarui(viewport.scrollLeft / Math.max(1, jarak()));
      track.addEventListener("click", saatKlik);
      track.addEventListener("focusin", saatKlik);
      viewport.addEventListener("scroll", saatGulir, { passive: true });
      lepas.push(() => {
        track.removeEventListener("click", saatKlik);
        track.removeEventListener("focusin", saatKlik);
        viewport.removeEventListener("scroll", saatGulir);
        delete viewport.dataset.gulir;
      });
    }

    pasangTrackHorizontal({
      seksi: ".seksi-fase",
      panggung: ".fase-pin",
      viewport: ".fase-viewport",
      track: ".fase-track",
      kartu: ".kartu-fase",
      angka: ".fase-progres-angka",
      labelKartu: ".fase-pilih",
    });

    const raksasa = cari(root, ".anggota-raksasa");
    if (raksasa) {
      mesin.timeline({
        scrollTrigger: { trigger: ".seksi-anggota", start: "top bottom", end: "bottom top", scrub: .6 },
      }).fromTo(raksasa, { xPercent: 4 }, { xPercent: -4, ease: "none" });
    }

    const proses = cari(root, ".proses-editorial-track");
    if (proses) {
      mesin.timeline({
        scrollTrigger: { trigger: proses, start: "top 92%", end: "top 55%", scrub: .4 },
      }).fromTo(cariSemua(root, ".kartu-proses-kopivision"), { y: 26 }, { y: 0, stagger: .08, ease: "none" });
    }

    const kartuCerita = cariSemua(root, ".kartu-catatan");
    if (kartuCerita.length) {
      mesin.timeline({
        scrollTrigger: { trigger: ".seksi-cerita", start: "top 85%", end: "top 35%", scrub: .5 },
      }).fromTo(kartuCerita, { y: 20, opacity: .4 }, { y: 0, opacity: 1, stagger: .05, ease: "none" });
    }
  }, root);

  return () => {
    lepas.forEach((fn) => fn());
    konteks.revert();
  };
}

export function useGerakKopiVision(rootRef: React.RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let aktif = true;
    const ukurKepala = () => root.style.setProperty(
      "--tinggi-kepala-aktual",
      `${document.querySelector<HTMLElement>(".kepala-situs")?.offsetHeight ?? 112}px`,
    );
    ukurKepala();
    ScrollTrigger.addEventListener("refreshInit", ukurKepala);
    const media = gsap.matchMedia();
    const images = Array.from(root.querySelectorAll<HTMLImageElement>(".hero-media img"));
    // Gerak baru mulai setelah piksel gambar siap, bukan hanya setelah berkas terunduh.
    void Promise.all([
      document.fonts?.ready,
      ...images.map((image) => image.decode().catch(() => undefined)),
    ]).then(() => {
      if (!aktif) return;
      media.add({
        gerak: "(prefers-reduced-motion: no-preference)",
        lapang: "(min-width: 1000px) and (min-height: 680px)",
      }, (context) => {
        if (!context.conditions?.gerak) return;
        return buatGerakKopiVision(root);
      });
      ScrollTrigger.refresh();
      // Pin mengubah posisi anchor. Navigasi awal dilakukan sesudah geometri final.
      if (window.location.hash) {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({
          behavior: "instant",
          block: "start",
        });
      }
    });
    const segarkan = () => ScrollTrigger.refresh();
    // Refresh hanya saat geometri berubah, tidak pernah pada setiap scroll.
    window.addEventListener("load", segarkan, { once: true });
    root.addEventListener("toggle", segarkan, true);
    void document.fonts?.ready.then(() => { if (aktif) segarkan(); });
    return () => {
      aktif = false;
      window.removeEventListener("load", segarkan);
      root.removeEventListener("toggle", segarkan, true);
      ScrollTrigger.removeEventListener("refreshInit", ukurKepala);
      root.style.removeProperty("--tinggi-kepala-aktual");
      media.revert();
    };
  }, [rootRef]);
}
