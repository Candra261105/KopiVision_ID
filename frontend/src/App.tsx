import { useEffect, useState } from "react";
import { fetchModelInfo } from "./api";
import { FieldNotesFooter } from "./components/FieldNotesFooter";
import { HeroParallax } from "./components/HeroParallax";
import { InspectionStudio } from "./components/InspectionStudio";
import { MaturitySpectrum } from "./components/MaturitySpectrum";
import { Navbar } from "./components/Navbar";
import { ScrollManifesto } from "./components/ScrollManifesto";
import { WorkflowStory } from "./components/WorkflowStory";
import type { ModelInfo } from "./types";

export function App() {
  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);
  const [backendError, setBackendError] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchModelInfo(controller.signal)
      .then((info) => {
        setModelInfo(info);
        setBackendError(null);
      })
      .catch((error) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setBackendError(error instanceof Error ? error.message : "Backend tidak terjangkau.");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    setReducedMotion(Boolean(media?.matches));

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    media?.addEventListener?.("change", handleMotionChange);

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        rafId = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      media?.removeEventListener?.("change", handleMotionChange);
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="roaster-app">
      <Navbar modelInfo={modelInfo} backendError={backendError} />
      <main>
        <HeroParallax
          scrollY={scrollY}
          reducedMotion={reducedMotion}
          modelName={modelInfo?.name}
        />
        <ScrollManifesto reducedMotion={reducedMotion} />
        <MaturitySpectrum reducedMotion={reducedMotion} />
        <WorkflowStory />
        <InspectionStudio />
      </main>
      <FieldNotesFooter modelInfo={modelInfo} />
    </div>
  );
}

export default App;
