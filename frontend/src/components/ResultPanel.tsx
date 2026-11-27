import { useState } from "react";
import type { AIExplanation, Detection, ModelInfo, PredictionResponse } from "../types";
import { DetectionCanvas } from "./DetectionCanvas";
import { capabilityLabel, capabilityStatusLabel } from "../lib/capabilities";
import { detectionWarnings, emptyResultExplanation } from "../lib/resultMessages";
import { selectedDetection } from "../lib/objectSelection";
import { ObjectCropSelector } from "./ObjectCropSelector";
import { ColorIndicatorChart } from "./ColorIndicatorChart";

type ResultPanelProps = {
  imageUrl: string | null;
  model: ModelInfo | null;
  prediction: PredictionResponse | null;
  ai: AIExplanation | null;
  busy: boolean;
  onExplain?: () => void;
  aiBusy?: boolean;
  aiMessage?: string | null;
};

const CONDITION_LABELS: Record<string, string> = {
  maturity: "Kematangan",
  rot: "Busuk",
  disease: "Penyakit",
  grade: "Grade",
};

function DetectionRow({ detection }: { detection: Detection }) {
  const conditions = Object.values(detection.conditions ?? {});
  const warnings = detectionWarnings(detection.warnings);
  return (
    <li className="detection-row">
      <span className="object-number">{String(detection.id).padStart(2, "0")}</span>
      <div className="detection-info">
        <div className="detection-title-line">
          <strong>{detection.fruit}</strong>
          <span className="conf-badge">{Math.round(detection.confidence * 100)}%</span>
        </div>
        <span className="row-meta">
          Status: {detection.review_status === "review" ? "Perlu review visual" : "Lolos deteksi"}
        </span>
        {warnings.length > 0 && (
          <div className="condition-list">
            {warnings.map((warning) => (
              <span className="condition-chip condition-review" key={warning}>
                {warning}
              </span>
            ))}
          </div>
        )}
        {conditions.length > 0 && (
          <div className="condition-list">
            {conditions.map((condition) => (
              <span
                key={condition.task}
                className={`condition-chip condition-${condition.status}`}
                title={condition.detail || undefined}
              >
                {CONDITION_LABELS[condition.task] ?? condition.task}:{" "}
                {condition.status === "available"
                  ? `${condition.label_display} (${Math.round((condition.confidence ?? 0) * 100)}%)`
                  : "perlu review"}
              </span>
            ))}
          </div>
        )}
      </div>
      <span className="stage-pill">
        {conditions.length > 0
          ? "Dinilai per objek"
          : detection.stage_available
            ? detection.stage
            : "Standar"}
      </span>
    </li>
  );
}

export function ResultPanel({
  imageUrl,
  model,
  prediction,
  ai,
  busy,
  onExplain,
  aiBusy = false,
  aiMessage = null,
}: ResultPanelProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"detections" | "quality" | "analysis">("detections");

  const enhancedUrl = prediction?.enhanced_image ?? imageUrl;
  const selected = selectedDetection(prediction?.detections ?? [], selectedId);
  const conditionActive = ["disease", "maturity", "rot", "grade"].some(
    (task) => prediction?.capabilities[task]?.status === "available",
  );

  return (
    <section className="result-panel" aria-labelledby="result-title">
      <div className="panel-heading">
        <div>
          <h2 id="result-title">Hasil Pemeriksaan Citra</h2>
          <span className="panel-subhead">Analisis objek &amp; evaluasi kualitas panen</span>
        </div>
        {busy ? (
          <div className="panel-status-pill busy">
            <span className="pulse-mini" />
            <span>Memproses...</span>
          </div>
        ) : (
          prediction && (
            <div className="panel-status-pill success">
              <span className="status-dot-green" />
              <span>{prediction.detections.length} Objek Terdeteksi</span>
            </div>
          )
        )}
      </div>

      {/* Segmented Tab Navigation */}
      <nav className="tab-nav" aria-label="Navigasi bagian hasil">
        <button
          type="button"
          className={`tab-button ${activeTab === "detections" ? "active" : ""}`}
          onClick={() => setActiveTab("detections")}
          aria-selected={activeTab === "detections"}
          role="tab"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="22" y1="12" x2="18" y2="12" />
            <line x1="6" y1="12" x2="2" y2="12" />
            <line x1="12" y1="6" x2="12" y2="2" />
            <line x1="12" y1="22" x2="12" y2="18" />
          </svg>
          <span>Deteksi &amp; BBox</span>
          {prediction && (
            <span className="tab-badge" aria-label={`${prediction.detections.length} objek`}>
              {prediction.detections.length}
            </span>
          )}
        </button>
        <button
          type="button"
          className={`tab-button ${activeTab === "quality" ? "active" : ""}`}
          onClick={() => setActiveTab("quality")}
          aria-selected={activeTab === "quality"}
          role="tab"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="4" y1="21" x2="4" y2="14" />
            <line x1="4" y1="10" x2="4" y2="3" />
            <line x1="12" y1="21" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12" y2="3" />
            <line x1="20" y1="21" x2="20" y2="16" />
            <line x1="20" y1="12" x2="20" y2="3" />
            <line x1="1" y1="14" x2="7" y2="14" />
            <line x1="9" y1="8" x2="15" y2="8" />
            <line x1="17" y1="16" x2="23" y2="16" />
          </svg>
          <span>Kualitas Citra</span>
        </button>
        <button
          type="button"
          className={`tab-button ${activeTab === "analysis" ? "active" : ""}`}
          onClick={() => setActiveTab("analysis")}
          aria-selected={activeTab === "analysis"}
          role="tab"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <span>Kondisi &amp; Catatan</span>
        </button>
      </nav>

      {/* Loading Skeleton */}
      {busy && (
        <div className="skeleton-container" aria-live="polite">
          <div className="skeleton-box" style={{ height: "220px" }} />
          <div className="skeleton-box" style={{ height: "54px" }} />
          <div className="skeleton-box" style={{ height: "78px" }} />
        </div>
      )}

      {/* Empty State */}
      {!prediction && !busy && (
        <div className="result-content">
          <div className="result-visual">
            <div className="result-empty">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="empty-icon" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <p className="empty-title">Menunggu Masukan Citra</p>
              <span className="empty-desc">
                Ambil snapshot kamera, unggah berkas lokal, atau pilih salah satu sampel cepat di sisi kiri untuk memulai inspeksi.
              </span>
            </div>
          </div>
          <div className="result-note">
            <strong>Siap Menganalisis 35 Komoditas</strong>
            <span>
              {model?.classes && model.classes.length > 3
                ? `Sistem mendeteksi hingga ${model.classes.length} jenis buah & sayur serta mengevaluasi metrik kecerahan, kontras, dan noise.`
                : "Sistem mendeteksi komoditas buah & sayur serta mengevaluasi metrik kecerahan dan kontras."}
            </span>
          </div>
        </div>
      )}

      {/* Results Content by Active Tab */}
      {!busy && prediction && (
        <div className="result-content">
          {/* TAB 1: Deteksi & Objek */}
          {activeTab === "detections" && (
            <>
              <div className="image-comparison">
                <figure>
                  <figcaption>Citra Hasil Deteksi (Enhanced + BBox)</figcaption>
                  <div className="result-visual">
                    <DetectionCanvas imageUrl={enhancedUrl} detections={prediction.detections} />
                  </div>
                </figure>
                {prediction.original_image && (
                  <figure>
                    <figcaption>Foto Mentah (Original)</figcaption>
                    <div className="result-visual">
                      <img className="original-preview" src={prediction.original_image} alt="Foto asli sebelum enhancement" />
                    </div>
                  </figure>
                )}
              </div>

              <div className="prediction-message">
                {prediction.detections.length === 0 ? emptyResultExplanation(prediction) : prediction.message}
              </div>

              {prediction.detections.length > 0 && (
                <>
                  <ul className="detection-list" aria-label="Daftar komoditas terdeteksi">
                    {prediction.detections.map((detection) => (
                      <DetectionRow key={detection.id} detection={detection} />
                    ))}
                  </ul>

                  <ObjectCropSelector
                    detections={prediction.detections}
                    selectedId={selected?.id ?? null}
                    onSelect={setSelectedId}
                  />
                </>
              )}

              {selected && (
                <section className="selected-object" aria-labelledby="selected-object-title">
                  <div className="selected-header">
                    <h3 id="selected-object-title">
                      Objek #{selected.id}: {selected.fruit}
                    </h3>
                    <span className="conf-pill">{Math.round(selected.confidence * 100)}% Keyakinan</span>
                  </div>
                  {selected.color_indicator && <ColorIndicatorChart segments={selected.color_indicator.hue_segments} />}
                  <div className="selected-status">
                    <strong>Pemeriksaan Visual:</strong>
                    <span>
                      Crop dan indikator sebaran warna membantu pemeriksaan awal di kebun/lab. Sistem tidak mendiagnosis kematangan atau kebusukan dari rentang warna semata.
                    </span>
                  </div>
                  {selected.warnings.length > 0 && (
                    <ul className="selected-warnings">
                      {selected.warnings.map((warning) => (
                        <li key={warning}>{warning}</li>
                      ))}
                    </ul>
                  )}
                </section>
              )}
            </>
          )}

          {/* TAB 2: Kualitas Citra */}
          {activeTab === "quality" && (
            <>
              {prediction.enhancement_status && (
                <div className="result-note">
                  <strong>
                    {prediction.enhancement_status === "enhanced"
                      ? "Citra Ditingkatkan Secara Adaptif"
                      : "Kualitas Citra Memenuhi Standar"}
                  </strong>
                  <span>
                    {prediction.enhancement_steps.length
                      ? `Tahapan perbaikan: ${prediction.enhancement_steps.join(", ")}.`
                      : "Koreksi adaptif tidak mengubah parameter gambar secara berlebihan."}
                  </span>
                </div>
              )}

              {prediction.quality && (
                <div className="quality-grid" aria-label="Metrik kualitas citra">
                  <div className="quality-card">
                    <span className="quality-title">Kecerahan</span>
                    <strong>{prediction.quality.brightness}</strong>
                    <span className="quality-unit">skala 0–255</span>
                  </div>
                  <div className="quality-card">
                    <span className="quality-title">Kontras</span>
                    <strong>{prediction.quality.contrast}</strong>
                    <span className="quality-unit">deviasi standar</span>
                  </div>
                  <div className="quality-card">
                    <span className="quality-title">Noise</span>
                    <strong>{prediction.quality.noise}</strong>
                    <span className="quality-unit">estimasi MAD</span>
                  </div>
                  <div className="quality-card">
                    <span className="quality-title">Ketajaman</span>
                    <strong>{prediction.quality.blur_score}</strong>
                    <span className="quality-unit">varians Laplacian</span>
                  </div>
                  <div className="quality-card">
                    <span className="quality-title">Silau (Glare)</span>
                    <strong>{Math.round(prediction.quality.glare_ratio * 100)}%</strong>
                    <span className="quality-unit">rasio piksel jenuh</span>
                  </div>
                  <div className="quality-card">
                    <span className="quality-title">Dimensi</span>
                    <strong>
                      {prediction.quality.width} × {prediction.quality.height}
                    </strong>
                    <span className="quality-unit">piksel</span>
                  </div>
                </div>
              )}

              {prediction.quality?.warnings && prediction.quality.warnings.length > 0 && (
                <div className="model-warning">
                  <strong>Peringatan Kualitas Citra:</strong>
                  <span>{prediction.quality.warnings.join(". ")}</span>
                </div>
              )}
            </>
          )}

          {/* TAB 3: Kondisi & Analisis */}
          {activeTab === "analysis" && (
            <>
              <div className="capability-list">
                <div className="capability-header">
                  <strong>Status Model Spesifik</strong>
                  <span className="capability-intro">
                    {conditionActive
                      ? "Model kondisi aktif membuat penilaian per objek untuk komoditas yang didukung."
                      : "Fitur di bawah ini belum membuat penilaian otomatis dari foto saat ini."}
                  </span>
                </div>
                {["disease", "maturity", "rot", "grade"].map((name) => {
                  const capability = prediction.capabilities[name] ?? {
                    status: "unavailable" as const,
                    detail: "Belum tersedia.",
                  };
                  return (
                    <div className="capability-row" key={name}>
                      <div>
                        <span>{capabilityLabel(name)}</span>
                        <small>{capability.detail}</small>
                      </div>
                      <span className={`capability-status capability-${capability.status}`}>
                        {capabilityStatusLabel(capability)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {prediction.recommendations.length > 0 && (
                <div className="recommendation-list">
                  <strong>Rekomendasi Lapangan</strong>
                  <ul>
                    {prediction.recommendations.map((recommendation) => (
                      <li key={recommendation}>{recommendation}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Integrated AI Assistant */}
              <section className="ai-section" aria-label="Konsultasi Panen">
                <div className="ai-header">
                  <div>
                    <h3>Konsultasi Agronomi Lanjutan (Opsional)</h3>
                    <p>
                      Kirimkan ringkasan metrik CV untuk interpretasi agronomis umum. Keputusan panen tetap di tangan praktisi lapangan.
                    </p>
                  </div>
                  {onExplain && (
                    <button
                      type="button"
                      className="button button-quiet"
                      onClick={onExplain}
                      disabled={aiBusy || busy}
                    >
                      {aiBusy ? "Menganalisis..." : "Minta Saran"}
                    </button>
                  )}
                </div>

                {aiMessage && (
                  <div className="ai-result">
                    <strong>Catatan Sistem:</strong>
                    <p>{aiMessage}</p>
                    {ai?.recommendations && ai.recommendations.length > 0 && (
                      <ul>
                        {ai.recommendations.map((rec) => (
                          <li key={rec}>{rec}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      )}
    </section>
  );
}
