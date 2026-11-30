import { useEffect, useMemo, useRef, useState } from "react";
import { CHERRY_PHASES } from "../lib/cherryPhases";
import {
  computeCardTilt,
  computeHorizontalTrack,
  computeSectionProgress,
} from "../lib/scrollMotion";

type MaturitySpectrumProps = {
  reducedMotion: boolean;
};

type PhaseCardItem = {
  id: string;
  index: string;
  labelId: string;
  labelEn: string;
  actionLabel: string;
  colorHex: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  harvestNote: string;
};

const ACTION_VIEW_CARD: PhaseCardItem = {
  id: "action_view",
  index: "06",
  labelId: "Filter Action View",
  labelEn: "ACTION VIEW",
  actionLabel: "Fokus Petik & Sanitasi",
  colorHex: "#22C55E",
  imageUrl: "/media/phases/action-view.jpg",
  imageAlt: "Dompolan ceri kopi merah siap petik di antara cabang pohon",
  description:
    "Mode kerja lapangan yang menyembunyikan buah mentah dan mengkal agar pemetik langsung melihat ceri siap petik dan buah cacat yang harus dibuang.",
  harvestNote: "Aktifkan di Studio Inspeksi untuk menyaring kotak deteksi secara cepat.",
};

export function MaturitySpectrum({ reducedMotion }: MaturitySpectrumProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(2);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const [sectionHeightPx, setSectionHeightPx] = useState<number | null>(null);

  const cards = useMemo<readonly PhaseCardItem[]>(
    () => [...CHERRY_PHASES, ACTION_VIEW_CARD],
    [],
  );

  useEffect(() => {
    if (reducedMotion) {
      setScrollProgress(0);
      setTranslateX(0);
      setSectionHeightPx(null);
      return;
    }

    let rafId = 0;

    const measureAndSync = () => {
      rafId = 0;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw <= 768) {
        setSectionHeightPx(null);
        setTranslateX(0);
        setScrollProgress(0);
        return;
      }

      const trackWidth = track.scrollWidth;
      const maxShift = Math.max(0, trackWidth - vw);
      const targetHeight = Math.round(vh + maxShift * 1.08);
      setSectionHeightPx((prev) => (prev === targetHeight ? prev : targetHeight));

      const rect = section.getBoundingClientRect();
      const progress = computeSectionProgress(rect.top, targetHeight, vh, false);
      const next = computeHorizontalTrack(progress, trackWidth, vw, false);
      setScrollProgress(next.progress);
      setTranslateX(next.translateX);
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measureAndSync);
    };

    measureAndSync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const activeCard = cards[selectedIndex] ?? cards[2];

  return (
    <section
      ref={sectionRef}
      className="hs apart"
      id="spektrum"
      style={
        !reducedMotion && sectionHeightPx !== null
          ? { height: `${sectionHeightPx}px` }
          : undefined
      }
    >
      <div
        className="tear-divider"
        style={{ background: "var(--charcoal-deep)" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path
            fill="#E06D2D"
            d="M0,30 C160,8 300,48 460,20 C620,0 740,46 910,24 C1060,6 1220,42 1440,18 L1440,54 L0,54 Z"
          />
        </svg>
      </div>

      <div className="hs__pin">
        <div className="hs__head">
          <div>
            <span className="apoc-lbl apoc-lbl--dark">
              02 / SPEKTRUM 5 FASE + ACTION VIEW
            </span>
            <h2 className="hs__ttl">LIMA FASE CERI, TIGA AKSI KEBUN.</h2>
          </div>
          <span className="hs__hint">
            GULIR ATAU KLIK KARTU · {Math.round(scrollProgress * 100)}%
          </span>
        </div>

        <div
          ref={trackRef}
          className="hs__track"
          style={
            reducedMotion
              ? undefined
              : { transform: `translate3d(${translateX}px, 0, 0)` }
          }
        >
          {cards.map((card, index) => {
            const isActive = index === selectedIndex;
            const tilt = computeCardTilt(index, scrollProgress, 1.8, reducedMotion);

            return (
              <button
                key={card.id}
                type="button"
                className={`perk ${isActive ? "perk--active" : ""}`}
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(0, ${tilt.offsetY}px, 0) rotate(${tilt.rotateDeg}deg)`,
                      }
                }
                onClick={() => setSelectedIndex(index)}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div className="perk__img">
                  <img src={card.imageUrl} alt={card.imageAlt} loading="lazy" />
                </div>

                <div className="perk__card">
                  <div className="perk__top">
                    <span className="perk__chip">
                      <i style={{ backgroundColor: card.colorHex }} aria-hidden="true" />
                      {card.actionLabel}
                    </span>
                    <span className="perk__num">
                      {card.index} / {card.labelEn}
                    </span>
                  </div>

                  <h3 className="perk__title">{card.labelId}</h3>
                  <p className="perk__desc">{card.description}</p>
                  <span className="perk__note">{card.harvestNote}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="phase-spotlight">
          <div key={activeCard.id} className="phase-spotlight__box">
            <div className="phase-spotlight__meta">
              <img
                className="phase-spotlight__thumb"
                src={activeCard.imageUrl}
                alt={activeCard.imageAlt}
              />
              <div>
                <strong>
                  {activeCard.index} · {activeCard.labelId} ({activeCard.actionLabel})
                </strong>
                <p>{activeCard.harvestNote}</p>
              </div>
            </div>

            <a className="apoc-btn apoc-btn--orange apoc-btn--sm" href="#studio">
              Uji Kelas Ini di Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
