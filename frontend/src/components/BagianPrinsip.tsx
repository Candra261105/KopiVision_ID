import { useEffect, useRef, useState } from "react";
import { computeManifestoLitCount, computeSectionProgress } from "../lib/scrollMotion";

type ScrollManifestoProps = {
  reducedMotion: boolean;
};

type ManifestoToken = {
  text: string;
  accent?: boolean;
};

const MANIFESTO_TOKENS: readonly ManifestoToken[] = [
  { text: "PETIK" },
  { text: "MERAH", accent: true },
  { text: "YANG" },
  { text: "TEPAT" },
  { text: "MENJAGA" },
  { text: "MANIS" },
  { text: "SEDARI" },
  { text: "RANTING." },
  { text: "SATU" },
  { text: "CERI" },
  { text: "MENTAH", accent: true },
  { text: "ATAU" },
  { text: "BERPENYAKIT", accent: true },
  { text: "CUKUP" },
  { text: "MERUSAK" },
  { text: "KARAKTER" },
  { text: "SATU" },
  { text: "LOT" },
  { text: "PANEN." },
];

export function ScrollManifesto({ reducedMotion }: ScrollManifestoProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [litCount, setLitCount] = useState<number>(() =>
    reducedMotion ? MANIFESTO_TOKENS.length : 4,
  );
  const [progress, setProgress] = useState<number>(() => (reducedMotion ? 1 : 0.2));

  useEffect(() => {
    if (reducedMotion) {
      setLitCount(MANIFESTO_TOKENS.length);
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const p = computeSectionProgress(rect.top, rect.height, window.innerHeight, false);
      // Light first few words immediately as section enters, then sweep cleanly to 100%
      const adjusted = Math.min(1, Math.max(0.16, p * 1.05 + 0.12));
      setProgress(p);
      setLitCount(computeManifestoLitCount(adjusted, MANIFESTO_TOKENS.length, false));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="mani" id="manifesto">
      <div
        className="tear-divider"
        style={{ background: "var(--paper-cream)", margin: "-1px 0 0", position: "absolute", top: 0, left: 0 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path
            fill="#0D0D0D"
            d="M0,26 C120,6 240,46 370,22 C500,2 620,44 760,24 C900,6 1040,48 1180,22 C1300,4 1380,34 1440,20 L1440,54 L0,54 Z"
          />
        </svg>
      </div>

      <div className="mani__pin">
        <div className="mani__eyebrow">
          <span className="apoc-lbl">01 / PRINSIP SELEKSI PANEN</span>
        </div>

        <p className="mani__text">
          {MANIFESTO_TOKENS.map((token, idx) => {
            const isLit = idx < litCount;
            const classes = [
              "mani-word",
              token.accent ? "mani-word--accent" : "",
              isLit ? "is-lit" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <span key={`${token.text}-${idx}`} className={classes}>
                {token.text}
              </span>
            );
          })}
        </p>

        <div className="mani__meter" aria-hidden="true">
          <span>GULIR UNTUK MEMBACA</span>
          <div className="mani__bar">
            <div
              className="mani__bar-fill"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span>
            {litCount}/{MANIFESTO_TOKENS.length} KATA
          </span>
        </div>
      </div>
    </section>
  );
}
