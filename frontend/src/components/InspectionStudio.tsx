import { useEffect, useRef, useState } from "react";
import { explainPrediction, predictImage } from "../api";
import {
  filterDetectionsByView,
  getPhaseMeta,
  summarizeHarvest,
  type InspectionViewMode,
} from "../lib/cherryPhases";
import type { AIExplanation, Detection, PredictionResponse } from "../types";
import { DetectionCanvas } from "./DetectionCanvas";

type InputMode = "upload" | "camera";

export function InspectionStudio() {
  const [inputMode, setInputMode] = useState<InputMode>("upload");
  const [viewMode, setViewMode] = useState<InspectionViewMode>("all");
  const [imageVariant, setImageVariant] = useState<"enhanced" | "original">("enhanced");
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [aiExplanation, setAiExplanation] = useState<AIExplanation | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("Browser ini tidak mendukung akses kamera.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setCameraError("Izin kamera ditolak atau perangkat kamera tidak ditemukan.");
    }
  };

  const runInspection = async (blob: Blob) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setBusy(true);
    setError(null);
    setAiExplanation(null);

    try {
      const data = await predictImage(blob, controller.signal);
      setPrediction(data);
      setSelectedId(data.detections[0]?.id ?? null);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Gagal memproses gambar.");
    } finally {
      setBusy(false);
    }
  };

  const handleFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Pilih file gambar (JPG, PNG, atau WEBP).");
      return;
    }
    void runInspection(file);
  };

  const captureFromCamera = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          void runInspection(blob);
        }
      },
      "image/jpeg",
      0.92,
    );
  };

  const handleExplain = async () => {
    if (!prediction?.inspection_id) return;
    setAiBusy(true);
    try {
      const explanation = await explainPrediction(prediction);
      setAiExplanation(explanation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal meminta penjelasan AI.");
    } finally {
      setAiBusy(false);
    }
  };

  const allDetections = prediction?.detections ?? [];
  const visibleDetections = filterDetectionsByView(allDetections, viewMode);
  const summary = summarizeHarvest(allDetections);
  const activeDetection: Detection | null =
    visibleDetections.find((item) => item.id === selectedId) ??
    visibleDetections[0] ??
    null;

  const displayedImage = prediction
    ? imageVariant === "enhanced"
      ? prediction.enhanced_image ?? prediction.original_image
      : prediction.original_image ?? prediction.enhanced_image
    : null;

  return (
    <section className="studio-section" id="studio">
      <div className="section-header">
        <span className="section-kicker">03 / STUDIO INSPEKSI CHERRYPICKER</span>
        <h2>Uji foto ranting kopi secara langsung.</h2>
      </div>

      <div className="studio-toolbar">
        <div className="mode-switch" role="tablist" aria-label="Sumber gambar">
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === "upload"}
            className={inputMode === "upload" ? "is-active" : ""}
            onClick={() => {
              stopCamera();
              setInputMode("upload");
            }}
          >
            Unggah Foto
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={inputMode === "camera"}
            className={inputMode === "camera" ? "is-active" : ""}
            onClick={() => {
              setInputMode("camera");
              void startCamera();
            }}
          >
            Kamera Live
          </button>
        </div>

        <div className="mode-switch" role="group" aria-label="Mode tampilan deteksi">
          <button
            type="button"
            className={viewMode === "all" ? "is-active" : ""}
            onClick={() => setViewMode("all")}
          >
            Semua Kelas (5)
          </button>
          <button
            type="button"
            className={viewMode === "action" ? "is-active" : ""}
            onClick={() => setViewMode("action")}
          >
            Action View (Panen)
          </button>
        </div>
      </div>

      {inputMode === "upload" ? (
        <div
          className={`dropzone ${isDragging ? "dropzone--dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => handleFiles(event.target.files)}
          />
          <div>
            <strong>Seret foto dompolan kopi ke sini</strong>
            <p>Format JPG, PNG, atau WEBP maksimal 10 MB. Foto diproses lokal oleh CherryPicker YOLOv8s.</p>
          </div>
          <button
            type="button"
            className="btn-brass"
            disabled={busy}
            onClick={() => fileInputRef.current?.click()}
          >
            {busy ? "Menganalisis..." : "Pilih Foto dari Perangkat"}
          </button>
        </div>
      ) : (
        <div className="camera-deck">
          <div className="camera-deck__feed">
            {cameraActive ? (
              <video ref={videoRef} autoPlay playsInline muted />
            ) : (
              <div className="camera-deck__placeholder">
                <p>{cameraError ?? "Kamera siap diaktifkan."}</p>
              </div>
            )}
          </div>
          <div className="camera-deck__controls">
            {!cameraActive ? (
              <button type="button" className="btn-brass" onClick={() => void startCamera()}>
                Aktifkan Kamera
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-brass"
                  disabled={busy}
                  onClick={captureFromCamera}
                >
                  {busy ? "Menganalisis..." : "Jepret & Deteksi"}
                </button>
                <button type="button" className="btn-ghost" onClick={stopCamera}>
                  Hentikan Kamera
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="lab-alert" role="alert">
          {error}
        </div>
      )}

      <div className="studio-grid">
        <div className="studio-panel studio-panel--canvas">
          <div className="panel-head">
            <span>KANVAS DETEKSI · {viewMode === "action" ? "ACTION VIEW" : "SEMUA KELAS"}</span>
            {prediction && (
              <div className="variant-toggle">
                <button
                  type="button"
                  className={imageVariant === "enhanced" ? "is-active" : ""}
                  onClick={() => setImageVariant("enhanced")}
                >
                  Cahaya Terkoreksi
                </button>
                <button
                  type="button"
                  className={imageVariant === "original" ? "is-active" : ""}
                  onClick={() => setImageVariant("original")}
                >
                  Foto Asli
                </button>
              </div>
            )}
          </div>

          <DetectionCanvas
            imageUrl={displayedImage}
            detections={visibleDetections}
            viewMode={viewMode}
            selectedId={activeDetection?.id ?? null}
            onSelectDetection={(id) => setSelectedId(id)}
          />

          {prediction && (
            <p className="panel-foot-note">
              {prediction.message} {viewMode === "action" && summary.leaveAlone > 0
                ? `(${summary.leaveAlone} ceri mentah/setengah matang disembunyikan pada Action View.)`
                : ""}
            </p>
          )}
        </div>

        <aside className="studio-panel studio-panel--report">
          <div className="panel-head">
            <span>RINGKASAN KEPUTUSAN PANEN</span>
            <span className="mono-badge">{summary.total} CERI</span>
          </div>

          <div className="harvest-cards">
            <div className="harvest-stat harvest-stat--pick">
              <span>PETIK SEKARANG</span>
              <strong>{summary.pickNow}</strong>
              <small>Ripe</small>
            </div>
            <div className="harvest-stat harvest-stat--leave">
              <span>BIARKAN MATANG</span>
              <strong>{summary.leaveAlone}</strong>
              <small>Semi + Unripe</small>
            </div>
            <div className="harvest-stat harvest-stat--remove">
              <span>BUANG SEGERA</span>
              <strong>{summary.removeNow}</strong>
              <small>Overripe + Diseased</small>
            </div>
          </div>

          {activeDetection ? (
            <div className="inspector-card">
              <div className="inspector-card__head">
                <div>
                  <span className="mono-badge">OBJ #{activeDetection.id}</span>
                  <h3>{getPhaseMeta(activeDetection.class_name).labelId}</h3>
                </div>
                <span
                  className="action-pill"
                  style={{
                    borderColor: getPhaseMeta(activeDetection.class_name).colorHex,
                    color: getPhaseMeta(activeDetection.class_name).colorHex,
                  }}
                >
                  {getPhaseMeta(activeDetection.class_name).actionLabel}
                </span>
              </div>

              <div className="inspector-card__body">
                {activeDetection.crop_image && (
                  <img
                    className="inspector-crop"
                    src={activeDetection.crop_image}
                    alt={`Crop ${activeDetection.fruit}`}
                  />
                )}
                <div className="inspector-meta">
                  <p>
                    Keyakinan model:{" "}
                    <strong>{(activeDetection.confidence * 100).toFixed(1)}%</strong>
                  </p>
                  <p>
                    Status tinjau:{" "}
                    <strong>
                      {activeDetection.review_status === "accepted" ? "Lolos" : "Perlu Tinjau"}
                    </strong>
                  </p>
                  {activeDetection.warnings.length > 0 && (
                    <p className="warning-line">
                      Catatan: {activeDetection.warnings.join(", ")}
                    </p>
                  )}
                </div>
              </div>

              {activeDetection.color_indicator && (
                <div className="hsv-bars">
                  <span className="hsv-bars__label">PROPORSI WARNA HSV</span>
                  <div className="hsv-bars__track">
                    <span
                      style={{
                        width: `${activeDetection.color_indicator.hue_segments.merah ?? 0}%`,
                        background: "#DC2626",
                      }}
                      title={`Merah ${activeDetection.color_indicator.hue_segments.merah ?? 0}%`}
                    />
                    <span
                      style={{
                        width: `${activeDetection.color_indicator.hue_segments.kuning ?? 0}%`,
                        background: "#EAB308",
                      }}
                      title={`Kuning ${activeDetection.color_indicator.hue_segments.kuning ?? 0}%`}
                    />
                    <span
                      style={{
                        width: `${activeDetection.color_indicator.hue_segments.hijau ?? 0}%`,
                        background: "#22C55E",
                      }}
                      title={`Hijau ${activeDetection.color_indicator.hue_segments.hijau ?? 0}%`}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="inspector-empty">
              Belum ada objek dipilih. Unggah foto ranting kopi untuk melihat detail per buah.
            </div>
          )}

          {visibleDetections.length > 0 && (
            <div className="detection-list" aria-label="Daftar objek terdeteksi">
              {visibleDetections.map((item) => {
                const meta = getPhaseMeta(item.class_name);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`detection-row ${activeDetection?.id === item.id ? "is-selected" : ""}`}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <span className="dot" style={{ backgroundColor: meta.colorHex }} />
                    <span className="detection-row__name">{meta.labelId}</span>
                    <span className="detection-row__action">{meta.actionLabel}</span>
                    <span className="detection-row__conf">
                      {(item.confidence * 100).toFixed(0)}%
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {prediction?.quality && (
            <div className="quality-strip">
              <span>CAHAYA {Math.round(prediction.quality.brightness)}/255</span>
              <span>BLUR {Math.round(prediction.quality.blur_score)}</span>
              <span>{prediction.quality.width}×{prediction.quality.height}px</span>
            </div>
          )}

          {prediction?.inspection_id && (
            <div className="ai-explain-box">
              <button
                type="button"
                className="btn-ghost btn-ghost--full"
                disabled={aiBusy}
                onClick={() => void handleExplain()}
              >
                {aiBusy ? "Menghubungi Asisten..." : "Minta Ringkasan Catatan AI"}
              </button>
              {aiExplanation && (
                <p className="ai-explain-box__text">
                  {aiExplanation.summary || aiExplanation.detail}
                </p>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
