import { useEffect, useState } from "react";
import { ambilInfoModel } from "./api";
import { AlurKebun } from "./components/AlurKebun";
import { BagianHero } from "./components/BagianHero";
import { BagianPrinsip } from "./components/BagianPrinsip";
import { CatatanKaki } from "./components/CatatanKaki";
import { NavigasiAtas } from "./components/NavigasiAtas";
import { SpektrumFase } from "./components/SpektrumFase";
import { StudioDeteksi } from "./components/StudioDeteksi";
import type { InfoModel } from "./tipe";

export function App() {
  const [infoModel, setInfoModel] = useState<InfoModel | null>(null);
  const [galatBackend, setGalatBackend] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    ambilInfoModel(controller.signal)
      .then((info) => {
        setInfoModel(info);
        setGalatBackend(null);
      })
      .catch((error) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setGalatBackend(error instanceof Error ? error.message : "Backend tidak terjangkau.");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    setReducedMotion(Boolean(media?.matches));

    const saatGerakBerubah = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    media?.addEventListener?.("change", saatGerakBerubah);

    let rafId = 0;
    const saatScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        rafId = 0;
      });
    };

    window.addEventListener("scroll", saatScroll, { passive: true });
    return () => {
      media?.removeEventListener?.("change", saatGerakBerubah);
      window.removeEventListener("scroll", saatScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="wadah-aplikasi">
      <NavigasiAtas infoModel={infoModel} galatBackend={galatBackend} />
      <main>
        <BagianHero
          scrollY={scrollY}
          reducedMotion={reducedMotion}
          namaModel={infoModel?.name}
        />
        <BagianPrinsip reducedMotion={reducedMotion} />
        <SpektrumFase reducedMotion={reducedMotion} />
        <AlurKebun />
        <StudioDeteksi />
      </main>
      <CatatanKaki infoModel={infoModel} />
    </div>
  );
}

export default App;
