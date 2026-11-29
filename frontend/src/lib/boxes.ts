export type NormalizedBox = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

export type CanvasBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type PercentBox = {
  left: string;
  top: string;
  width: string;
  height: string;
};

export function toCanvasBox(box: NormalizedBox, width: number, height: number): CanvasBox {
  const rounded = (value: number): number => Math.round(value * 1000) / 1000;
  return {
    x: rounded(box.x1 * width),
    y: rounded(box.y1 * height),
    width: rounded((box.x2 - box.x1) * width),
    height: rounded((box.y2 - box.y1) * height),
  };
}

export function toPercentBox(box: NormalizedBox): PercentBox {
  const clamp = (value: number): number => {
    if (!Number.isFinite(value)) return 0;
    return Math.min(1, Math.max(0, value));
  };
  const x1 = clamp(box.x1);
  const y1 = clamp(box.y1);
  const x2 = clamp(box.x2);
  const y2 = clamp(box.y2);
  const pct = (value: number): string => `${Math.round(value * 10000) / 100}%`;
  return {
    left: pct(x1),
    top: pct(y1),
    width: pct(Math.max(0, x2 - x1)),
    height: pct(Math.max(0, y2 - y1)),
  };
}
