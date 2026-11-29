import { computeParallaxOffset } from "../lib/parallax";

type HeroParallaxProps = {
  scrollY: number;
  reducedMotion: boolean;
  modelName?: string;
};

export function HeroParallax({ scrollY, reducedMotion, modelName }: HeroParallaxProps) {
  const auraY = computeParallaxOffset(scrollY, 0.16, reducedMotion);
  const branchY = computeParallaxOffset(scrollY, 0.34, reducedMotion);
  const copyY = computeParallaxOffset(scrollY, -0.08, reducedMotion);

  return (
    <section className="hero-lab" id="hero">
      <div
        className="hero-lab__aura"
        style={{ transform: `translate3d(0, ${auraY}px, 0)` }}
        aria-hidden="true"
      />

      <div className="hero-lab__grid-lines" aria-hidden="true">
        <span className="hero-lab__coord hero-lab__coord--tl">LAT -7.1509 · ELEV 1,450M</span>
        <span className="hero-lab__coord hero-lab__coord--tr">MAP@0.5 · 91.2%</span>
      </div>

      <div
        className="hero-lab__botanical"
        style={{ transform: `translate3d(0, ${branchY}px, 0)` }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 640 640" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="330" cy="310" r="218" stroke="rgba(201,162,77,0.16)" strokeDasharray="4 8" />
          <circle cx="330" cy="310" r="154" stroke="rgba(251,250,243,0.08)" />
          <path
            d="M120 430C215 365 305 295 495 160"
            stroke="#C9A24D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M270 330C245 268 202 225 148 214C178 265 218 308 270 330Z"
            fill="rgba(58, 107, 76, 0.42)"
            stroke="#5D8C6D"
            strokeWidth="1.5"
          />
          <path
            d="M358 260C418 240 475 256 520 296C465 308 408 296 358 260Z"
            fill="rgba(58, 107, 76, 0.34)"
            stroke="#5D8C6D"
            strokeWidth="1.5"
          />
          <g>
            <circle cx="242" cy="366" r="34" fill="#9E1B1E" stroke="#FBFAF3" strokeOpacity="0.22" />
            <circle cx="231" cy="355" r="9" fill="#E14B4B" fillOpacity="0.48" />
            <circle cx="304" cy="318" r="38" fill="#B91C1C" stroke="#FBFAF3" strokeOpacity="0.24" />
            <circle cx="292" cy="306" r="10" fill="#F87171" fillOpacity="0.4" />
            <circle cx="372" cy="288" r="30" fill="#C86D1F" stroke="#FBFAF3" strokeOpacity="0.2" />
            <circle cx="362" cy="279" r="8" fill="#FBBF24" fillOpacity="0.38" />
            <circle cx="434" cy="224" r="26" fill="#3E6B2C" stroke="#FBFAF3" strokeOpacity="0.2" />
            <circle cx="426" cy="216" r="7" fill="#86B049" fillOpacity="0.45" />
          </g>
          <rect
            x="258"
            y="272"
            width="92"
            height="92"
            rx="12"
            stroke="#22C55E"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text x="262" y="264" fill="#22C55E" fontSize="11" fontFamily="monospace">
            RIPE · 0.94
          </text>
        </svg>
      </div>

      <div
        className="hero-lab__content"
        style={{ transform: `translate3d(0, ${copyY}px, 0)` }}
      >
        <p className="hero-lab__eyebrow">
          LABORATORIUM PANEN KOPI · {modelName ?? "CHERRYPICKER YOLOV8S"}
        </p>
        <h1 className="hero-lab__title">
          Presisi Membaca <em>Kematangan</em> Ceri Kopi.
        </h1>
        <p className="hero-lab__subtitle">
          Inspeksi visual langsung dari ranting untuk memisahkan buah siap petik,
          fase transisi, buah lewat matang, dan indikasi penyakit dalam satu alur.
        </p>

        <div className="hero-lab__actions">
          <a className="btn-brass" href="#studio">
            Mulai Inspeksi Foto
          </a>
          <a className="btn-ghost" href="#spektrum">
            Pelajari 5 Fase Ceri
          </a>
        </div>

        <div className="hero-lab__metrics">
          <div>
            <span>5 KELAS</span>
            <strong>Ripe · Semi · Unripe · Over · Diseased</strong>
          </div>
          <div>
            <span>AKURASI UJI</span>
            <strong>91,2% mAP@0.5</strong>
          </div>
          <div>
            <span>MODE KEPUTUSAN</span>
            <strong>Semua Kelas &amp; Action View</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
