import type { Kotak } from "../tipe";

export type KotakPersen = {
  left: string;
  top: string;
  width: string;
  height: string;
};

export function kePersenKotak(kotak: Kotak): KotakPersen {
  const clamp = (value: number): number => {
    if (!Number.isFinite(value)) return 0;
    return Math.min(1, Math.max(0, value));
  };
  const x1 = clamp(kotak.x1);
  const y1 = clamp(kotak.y1);
  const x2 = clamp(kotak.x2);
  const y2 = clamp(kotak.y2);
  const persen = (value: number): string => `${Math.round(value * 10000) / 100}%`;
  return {
    left: persen(x1),
    top: persen(y1),
    width: persen(Math.max(0, x2 - x1)),
    height: persen(Math.max(0, y2 - y1)),
  };
}
