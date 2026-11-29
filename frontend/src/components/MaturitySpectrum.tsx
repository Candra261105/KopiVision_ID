import { useEffect, useRef, useState } from "react";
import { CHERRY_PHASES, type CherryPhaseMeta } from "../lib/cherryPhases";

export function MaturitySpectrum() {
  const [activeIndex, setActiveIndex] = useState(2);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elements = cardRefs.current.filter((item): item is HTMLElement => item !== null);
    if (!elements.length || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-phase-index"));
            if (!Number.isNaN(index)) {
              setActiveIndex(index);
            }
          }
        }
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: 0.1,
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const activePhase: CherryPhaseMeta = CHERRY_PHASES[activeIndex] ?? CHERRY_PHASES[2];

  return (
    <section className="spectrum-section" id="spektrum">
      <div className="section-header">
        <span className="section-kicker">02 / SPEKTRUM KEMATANGAN CHERRYPICKER</span>
        <h2>Lima fase di ranting, tiga keputusan panen.</h2>
      </div>

      <div className="spectrum-split">
        <div className="spectrum-sticky">
          <div className="specimen-stage">
            <span className="specimen-stage__tag">
              {activePhase.index} · {activePhase.labelEn}
            </span>

            <div
              className="specimen-orb"
              style={{
                background: activePhase.orbGradient,
                boxShadow: `0 28px 80px ${activePhase.colorHex}38`,
              }}
            >
              <span className="specimen-orb__stem" aria-hidden="true" />
            </div>

            <div className="specimen-stage__caption">
              <h3>{activePhase.labelId}</h3>
              <p className="specimen-stage__note">{activePhase.harvestNote}</p>
              <span
                className="action-pill"
                style={{
                  borderColor: activePhase.colorHex,
                  color: activePhase.colorHex,
                }}
              >
                Aksi: {activePhase.actionLabel}
              </span>
            </div>
          </div>
        </div>

        <div className="spectrum-cards">
          {CHERRY_PHASES.map((phase, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={phase.id}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                data-phase-index={index}
                className={`phase-card ${isActive ? "phase-card--active" : ""}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <div className="phase-card__top">
                  <span className="phase-card__code">
                    {phase.index} / {phase.labelEn}
                  </span>
                  <span
                    className="phase-card__swatch"
                    style={{ backgroundColor: phase.colorHex }}
                  >
                    {phase.actionLabel}
                  </span>
                </div>
                <h3>{phase.labelId}</h3>
                <p>{phase.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
