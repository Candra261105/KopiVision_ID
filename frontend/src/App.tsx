import { useEffect, useState } from "react";
import { explainPrediction, fetchModelInfo, predictImage } from "./api";
import { CameraPanel } from "./components/CameraPanel";
import { CommodityModal } from "./components/CommodityModal";
import { ResultPanel } from "./components/ResultPanel";
import { StatusBanner } from "./components/StatusBanner";
import type { AIExplanation, ModelInfo, PredictionResponse } from "./types";

export default function App() {
  const [model, setModel] = useState<ModelInfo | null>(null);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiBusy, setAiBusy] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AIExplanation | null>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    void fetchModelInfo(controller.signal)
      .then((info) => {
        setModel(info);
        setError(null);
      })
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        setError("Backend belum berjalan. Jalankan run_all.cmd lalu muat ulang halaman.");
      });
    return () => controller.abort();
  }, []);

  async function handleImage(file: Blob) {
    setBusy(true);
    setError(null);
    setPrediction(null);
    setAiMessage(null);
    setAiResult(null);

    const nextUrl = URL.createObjectURL(file);
    setImageUrl((previous) => {
      if (previous) URL.revokeObjectURL(previous);
      return nextUrl;
    });

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);

    try {
      setPrediction(await predictImage(file, controller.signal));
    } catch (reason) {
      setError(
        reason instanceof DOMException && reason.name === "AbortError"
          ? "Proses melewati batas 8 detik. Coba gambar yang lebih kecil."
          : reason instanceof Error
            ? reason.message
            : "Gambar tidak dapat diproses.",
      );
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  }

  async function handleExplain() {
    if (!prediction || aiBusy) return;
    setAiBusy(true);
    setAiMessage(null);
    try {
      const explanation = await explainPrediction(prediction);
      setAiResult(explanation);
      setAiMessage(`${explanation.summary || explanation.detail} ${explanation.recommendations.join(" ")}`.trim());
    } catch (reason) {
      setAiMessage(reason instanceof Error ? reason.message : "Penjelasan AI tidak tersedia.");
    } finally {
      setAiBusy(false);
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <a className="brand" href="/" aria-label="FruitVision ID beranda">
            <span className="brand-seed" />
            <span className="brand-text">FruitVision <em>ID</em></span>
          </a>
          <span className="workstation-pill">
            Workstation Inspeksi Panen
          </span>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="commodity-trigger-btn"
            onClick={() => setCatalogOpen(true)}
            aria-label="Buka katalog 35 komoditas"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <span>Target: {model?.classes?.length ?? 35} Komoditas</span>
            <span className="trigger-badge">Katalog</span>
          </button>

          <div className="connection-status">
            <span className="status-indicator-dot" />
            <span>{model?.model_available ? "Model Siap" : "Offline"}</span>
          </div>
        </div>
      </header>

      {error && <StatusBanner kind="error">{error}</StatusBanner>}

      <div className="workspace">
        <CameraPanel busy={busy} onImage={(file) => void handleImage(file)} />
        <ResultPanel
          imageUrl={imageUrl}
          model={model}
          prediction={prediction}
          ai={aiResult}
          busy={busy}
          onExplain={() => void handleExplain()}
          aiBusy={aiBusy}
          aiMessage={aiMessage}
        />
      </div>

      <footer className="footer">
        <span>FruitVision ID · Produksi & Laboratorium PCT106</span>
        <span>
          {model?.classes && model.classes.length > 3
            ? `Deteksi ${model.classes.length} Komoditas Buah & Sayur + Evaluasi Kualitas Citra`
            : "Deteksi Multi-Komoditas + Evaluasi Kualitas Citra"}
        </span>
        <span>Kondisi aktif mengikuti komoditas dan status model yang ditampilkan</span>
      </footer>

      <CommodityModal
        isOpen={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        classes={model?.classes}
      />
    </main>
  );
}
