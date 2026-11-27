import { useEffect, useRef, useState } from "react";

type CameraPanelProps = {
  busy: boolean;
  onImage: (file: Blob) => void;
};

const QUICK_SAMPLES = [
  { id: "apple", label: "Apel", url: "/samples/apple.jpg" },
  { id: "banana", label: "Pisang", url: "/samples/banana.jpg" },
  { id: "tomato", label: "Tomat", url: "/samples/tomato.jpg" },
  { id: "orange", label: "Jeruk", url: "/samples/orange.jpg" },
  { id: "cabbage", label: "Kubis", url: "/samples/cabbage.jpg" },
  { id: "watermelon", label: "Semangka", url: "/samples/watermelon.jpg" },
];

export function CameraPanel({ busy, onImage }: CameraPanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [starting, setStarting] = useState(false);

  useEffect(() => () => streamRef.current?.getTracks().forEach((track: MediaStreamTrack) => track.stop()), []);

  async function startCamera() {
    if (starting) return;
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("Perangkat atau browser tidak mendukung streaming kamera langsung. Gunakan opsi unggah gambar.");
      return;
    }
    setStarting(true);
    streamRef.current?.getTracks().forEach((track: MediaStreamTrack) => track.stop());
    streamRef.current = null;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setActive(true);
    } catch {
      streamRef.current?.getTracks().forEach((track: MediaStreamTrack) => track.stop());
      streamRef.current = null;
      setActive(false);
      setCameraError("Akses kamera ditolak atau sedang digunakan aplikasi lain.");
    } finally {
      setStarting(false);
    }
  }

  function capture() {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    canvas.toBlob((blob) => blob && onImage(blob), "image/jpeg", 0.9);
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track: MediaStreamTrack) => track.stop());
    streamRef.current = null;
    setActive(false);
  }

  async function handleLoadSample(url: string) {
    if (busy) return;
    try {
      const resp = await fetch(url);
      const blob = await resp.blob();
      onImage(blob);
    } catch {
      setCameraError("Gagal memuat sampel gambar lokal.");
    }
  }

  return (
    <section className="camera-panel" aria-labelledby="camera-title">
      <div className="panel-heading">
        <div>
          <h2 id="camera-title">Kamera &amp; Masukan Citra</h2>
          <span className="panel-subhead">Arahkan fokus panen atau pilih sampel uji</span>
        </div>
        <div className="panel-status-pill">
          <span className={`live-dot ${active ? "is-live" : ""}`} />
          <span>{active ? "Kamera Aktif" : "Siap"}</span>
        </div>
      </div>

      <div className="camera-frame">
        {/* Viewfinder Industrial Reticle */}
        <div className="viewfinder-reticle" aria-hidden="true">
          <span className="reticle-corner corner-tl" />
          <span className="reticle-corner corner-tr" />
          <span className="reticle-corner corner-bl" />
          <span className="reticle-corner corner-br" />
          <span className="reticle-crosshair" />
        </div>

        <video ref={videoRef} className={active ? "visible" : ""} muted playsInline aria-label="Pratinjau kamera langsung" />
        
        {!active && (
          <div className="camera-empty">
            <span className="camera-mark" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                <circle cx="12" cy="13" r="3" />
              </svg>
            </span>
            <p>Jendela Pembidikan</p>
            <small>Nyalakan kamera live, unggah foto hasil panen, atau pilih sampel cepat di bawah.</small>
          </div>
        )}
      </div>

      <div className="camera-actions">
        {!active ? (
          <button type="button" className="button button-primary" onClick={() => void startCamera()} disabled={busy || starting}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
            <span>{starting ? "Menyalakan..." : "Nyalakan Kamera"}</span>
          </button>
        ) : (
          <button type="button" className="button button-primary" onClick={capture} disabled={busy}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>Ambil Snapshot</span>
          </button>
        )}

        {active && (
          <button type="button" className="button button-quiet" onClick={stopCamera}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            </svg>
            <span>Hentikan</span>
          </button>
        )}

        <label className="button button-quiet file-button" htmlFor="fruit-upload">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          <span>Unggah Berkas</span>
          <input
            id="fruit-upload"
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onImage(file);
              event.target.value = "";
            }}
            disabled={busy}
          />
        </label>
      </div>

      {cameraError && <p className="inline-error">{cameraError}</p>}

      {/* Quick Sample Selector */}
      <div className="sample-presets">
        <span className="sample-label">Uji Cepat Sampel:</span>
        <div className="sample-tags">
          {QUICK_SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="sample-tag-btn"
              onClick={() => void handleLoadSample(sample.url)}
              disabled={busy}
              title={`Uji sampel komoditas ${sample.label}`}
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
