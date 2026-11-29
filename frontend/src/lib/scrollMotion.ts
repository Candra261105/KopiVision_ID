function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function computeSectionProgress(
  rectTop: number,
  sectionHeight: number,
  viewportHeight: number,
  reducedMotion: boolean,
): number {
  if (reducedMotion) return 0;
  if (!Number.isFinite(rectTop) || !Number.isFinite(sectionHeight) || !Number.isFinite(viewportHeight)) {
    return 0;
  }
  const travel = sectionHeight - viewportHeight;
  if (travel <= 0) return 0;
  return clamp01(-rectTop / travel);
}

export function computeManifestoLitCount(
  progress: number,
  totalWords: number,
  reducedMotion: boolean,
): number {
  const safeTotal = Number.isFinite(totalWords) && totalWords > 0 ? Math.floor(totalWords) : 0;
  if (reducedMotion) return safeTotal;
  return Math.round(clamp01(progress) * safeTotal);
}

export type HorizontalTrackState = {
  translateX: number;
  progress: number;
};

export function computeHorizontalTrack(
  progress: number,
  trackWidth: number,
  viewportWidth: number,
  reducedMotion: boolean,
): HorizontalTrackState {
  if (reducedMotion) {
    return { translateX: 0, progress: 0 };
  }
  const clamped = clamp01(progress);
  const maxShift =
    Number.isFinite(trackWidth) && Number.isFinite(viewportWidth)
      ? Math.max(0, trackWidth - viewportWidth)
      : 0;
  const raw = Math.round(-clamped * maxShift * 10) / 10;
  const translateX = raw === 0 ? 0 : raw;
  return { translateX, progress: clamped };
}

export type CardTiltState = {
  offsetY: number;
  rotateDeg: number;
};

export function computeCardTilt(
  index: number,
  progress: number,
  baseAngleDeg: number,
  reducedMotion: boolean,
): CardTiltState {
  if (reducedMotion) {
    return { offsetY: 0, rotateDeg: 0 };
  }
  const p = clamp01(progress);
  const direction = index % 2 === 0 ? -1 : 1;
  const wave = Math.sin(p * Math.PI + index * 0.85);
  const rotateDeg = Math.round((direction * baseAngleDeg + wave * 1.15) * 100) / 100;
  const offsetY = Math.round((Math.cos(p * Math.PI * 1.4 + index) * 10 + (index % 2 === 0 ? -4 : 6)) * 10) / 10;
  return { offsetY, rotateDeg };
}
