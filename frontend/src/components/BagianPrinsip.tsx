import { useEffect, useRef, useState } from "react";
import { hitungKataMenyala, hitungProgresBagian } from "../lib/gerakScroll";

type PropsBagianPrinsip = {
  reducedMotion: boolean;
};

type KataPrinsip = {
  teks: string;
  sorot?: boolean;
};

const KATA_PRINSIP: readonly KataPrinsip[] = [
  { teks: "PETIK" },
  { teks: "MERAH", sorot: true },
  { teks: "YANG" },
  { teks: "TEPAT" },
  { teks: "MENJAGA" },
  { teks: "MANIS" },
  { teks: "SEDARI" },
  { teks: "RANTING." },
  { teks: "SATU" },
  { teks: "CERI" },
  { teks: "MENTAH", sorot: true },
  { teks: "ATAU" },
  { teks: "BERPENYAKIT", sorot: true },
  { teks: "CUKUP" },
  { teks: "MERUSAK" },
  { teks: "KARAKTER" },
  { teks: "SATU" },
  { teks: "LOT" },
  { teks: "PANEN." },
];

export function BagianPrinsip({ reducedMotion }: PropsBagianPrinsip) {
  const bagianRef = useRef<HTMLElement | null>(null);
  const [jumlahMenyala, setJumlahMenyala] = useState<number>(() =>
    reducedMotion ? KATA_PRINSIP.length : 4,
  );
  const [progres, setProgres] = useState<number>(() => (reducedMotion ? 1 : 0.2));

  useEffect(() => {
    if (reducedMotion) {
      setJumlahMenyala(KATA_PRINSIP.length);
      setProgres(1);
      return;
    }

    let rafId = 0;

    const perbarui = () => {
      rafId = 0;
      const el = bagianRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const p = hitungProgresBagian(rect.top, rect.height, window.innerHeight, false);
      // Nyalakan beberapa kata awal segera saat bagian masuk viewport, lalu sapu ke 100%
      const disesuaikan = Math.min(1, Math.max(0.16, p * 1.05 + 0.12));
      setProgres(p);
      setJumlahMenyala(hitungKataMenyala(disesuaikan, KATA_PRINSIP.length, false));
    };

    const saatScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(perbarui);
    };

    perbarui();
    window.addEventListener("scroll", saatScroll, { passive: true });
    window.addEventListener("resize", saatScroll);

    return () => {
      window.removeEventListener("scroll", saatScroll);
      window.removeEventListener("resize", saatScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section ref={bagianRef} className="prinsip" id="prinsip">
      <div
        className="pembatas-sobekan"
        style={{ background: "var(--krem-kertas)", margin: "-1px 0 0", position: "absolute", top: 0, left: 0 }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path
            fill="#0D0D0D"
            d="M0,26 C120,6 240,46 370,22 C500,2 620,44 760,24 C900,6 1040,48 1180,22 C1300,4 1380,34 1440,20 L1440,54 L0,54 Z"
          />
        </svg>
      </div>

      <div className="prinsip__tahan">
        <div className="prinsip__label">
          <span className="label-bagian">01 / PRINSIP SELEKSI PANEN</span>
        </div>

        <p className="prinsip__teks">
          {KATA_PRINSIP.map((kata, idx) => {
            const menyala = idx < jumlahMenyala;
            const kelas = [
              "kata-prinsip",
              kata.sorot ? "kata-prinsip--sorot" : "",
              menyala ? "menyala" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <span key={`${kata.teks}-${idx}`} className={kelas}>
                {kata.teks}
              </span>
            );
          })}
        </p>

        <div className="prinsip__pengukur" aria-hidden="true">
          <span>GULIR UNTUK MEMBACA</span>
          <div className="prinsip__bilah">
            <div
              className="prinsip__isi-bilah"
              style={{ width: `${Math.round(progres * 100)}%` }}
            />
          </div>
          <span>
            {jumlahMenyala}/{KATA_PRINSIP.length} KATA
          </span>
        </div>
      </div>
    </section>
  );
}
