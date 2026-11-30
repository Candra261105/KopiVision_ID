function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function hitungGeserParalaks(
  scrollY: number,
  speed: number,
  reducedMotion: boolean,
): number {
  if (reducedMotion || !Number.isFinite(scrollY) || !Number.isFinite(speed)) {
    return 0;
  }
  return Math.round(scrollY * speed * 100) / 100;
}

export function hitungProgresBagian(
  rectTop: number,
  sectionHeight: number,
  viewportHeight: number,
  reducedMotion: boolean,
): number {
  if (reducedMotion) return 0;
  if (
    !Number.isFinite(rectTop) ||
    !Number.isFinite(sectionHeight) ||
    !Number.isFinite(viewportHeight)
  ) {
    return 0;
  }
  const jarak = sectionHeight - viewportHeight;
  if (jarak <= 0) return 0;
  return clamp01(-rectTop / jarak);
}

export function hitungKataMenyala(
  progress: number,
  totalWords: number,
  reducedMotion: boolean,
): number {
  const aman = Number.isFinite(totalWords) && totalWords > 0 ? Math.floor(totalWords) : 0;
  if (reducedMotion) return aman;
  return Math.round(clamp01(progress) * aman);
}

export type KondisiJalurHorizontal = {
  translateX: number;
  progress: number;
};

export function hitungJalurHorizontal(
  progress: number,
  trackWidth: number,
  viewportWidth: number,
  reducedMotion: boolean,
): KondisiJalurHorizontal {
  if (reducedMotion) {
    return { translateX: 0, progress: 0 };
  }
  const terjaga = clamp01(progress);
  const geserMaks =
    Number.isFinite(trackWidth) && Number.isFinite(viewportWidth)
      ? Math.max(0, trackWidth - viewportWidth)
      : 0;
  const mentah = Math.round(-terjaga * geserMaks * 10) / 10;
  const translateX = mentah === 0 ? 0 : mentah;
  return { translateX, progress: terjaga };
}

export type KemiringanKartu = {
  offsetY: number;
  rotateDeg: number;
};

export function hitungMiringKartu(
  index: number,
  progress: number,
  baseAngleDeg: number,
  reducedMotion: boolean,
): KemiringanKartu {
  if (reducedMotion) {
    return { offsetY: 0, rotateDeg: 0 };
  }
  const p = clamp01(progress);
  const arah = index % 2 === 0 ? -1 : 1;
  const gelombang = Math.sin(p * Math.PI + index * 0.85);
  const rotateDeg = Math.round((arah * baseAngleDeg + gelombang * 1.15) * 100) / 100;
  const offsetY =
    Math.round((Math.cos(p * Math.PI * 1.4 + index) * 10 + (index % 2 === 0 ? -4 : 6)) * 10) / 10;
  return { offsetY, rotateDeg };
}
