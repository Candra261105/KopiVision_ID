import { toPercentBox } from "../lib/boxes";
import { getPhaseMeta, type InspectionViewMode } from "../lib/cherryPhases";
import type { Detection } from "../types";

type DetectionCanvasProps = {
  imageUrl: string | null;
  detections: Detection[];
  viewMode: InspectionViewMode;
  selectedId: number | null;
  onSelectDetection: (id: number) => void;
};

export function DetectionCanvas({
  imageUrl,
  detections,
  viewMode,
  selectedId,
  onSelectDetection,
}: DetectionCanvasProps) {
  if (!imageUrl) {
    return (
      <div className="canvas-empty">
        <img src="/media/beans/bean-3.webp" alt="" aria-hidden="true" />
        <p>Belum ada foto di kanvas inspeksi.</p>
        <small>Pilih salah satu foto contoh di atas, unggah foto ranting kopi, atau gunakan kamera.</small>
      </div>
    );
  }

  return (
    <div className="detection-canvas">
      <div className="detection-canvas__stage">
        <img src={imageUrl} alt="Hasil inspeksi ceri kopi" />

        <div className="detection-canvas__overlay">
          {detections.map((item) => {
            const box = toPercentBox(item.box);
            const meta = getPhaseMeta(item.class_name);
            const color =
              viewMode === "action"
                ? meta.actionKey === "pick_now"
                  ? "#22C55E"
                  : "#EF4444"
                : meta.colorHex;
            const isSelected = selectedId === item.id;
            const labelText =
              viewMode === "action"
                ? `${meta.actionLabel} · ${(item.confidence * 100).toFixed(0)}%`
                : `${meta.labelId} · ${(item.confidence * 100).toFixed(0)}%`;

            return (
              <button
                key={item.id}
                type="button"
                className={`bbox ${isSelected ? "bbox--selected" : ""}`}
                style={{
                  left: box.left,
                  top: box.top,
                  width: box.width,
                  height: box.height,
                  borderColor: color,
                }}
                onClick={() => onSelectDetection(item.id)}
                title={`${meta.labelId} (${(item.confidence * 100).toFixed(1)}%)`}
              >
                <span className="bbox__tag" style={{ backgroundColor: color }}>
                  {labelText}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
