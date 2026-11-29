import { useEffect, useRef, useState } from "react";
import { toCanvasBox } from "../lib/boxes";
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
  const imageRef = useRef<HTMLImageElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = imageRef.current;
    if (!element) return;

    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    };

    updateSize();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateSize);
      observer.observe(element);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [imageUrl]);

  if (!imageUrl) {
    return (
      <div className="canvas-empty">
        <span className="canvas-empty__reticle" aria-hidden="true" />
        <p>Belum ada foto di kanvas inspeksi.</p>
        <small>Unggah foto ranting kopi atau ambil gambar dari kamera di atas.</small>
      </div>
    );
  }

  return (
    <div className="detection-canvas">
      <img
        ref={imageRef}
        src={imageUrl}
        alt="Hasil inspeksi ceri kopi"
        onLoad={() => {
          const rect = imageRef.current?.getBoundingClientRect();
          if (rect) setSize({ width: rect.width, height: rect.height });
        }}
      />

      {size.width > 0 && size.height > 0 && (
        <div className="detection-canvas__overlay">
          {detections.map((item) => {
            const box = toCanvasBox(item.box, size.width, size.height);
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
                  left: `${box.x}px`,
                  top: `${box.y}px`,
                  width: `${box.width}px`,
                  height: `${box.height}px`,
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
      )}
    </div>
  );
}
