export function clampProgress(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function computeParallaxOffset(
  scrollY: number,
  speed: number,
  reducedMotion: boolean,
): number {
  if (reducedMotion || !Number.isFinite(scrollY) || !Number.isFinite(speed)) {
    return 0;
  }
  return Math.round(scrollY * speed * 100) / 100;
}
