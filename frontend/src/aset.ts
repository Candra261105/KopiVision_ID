const AKAR_ASET = import.meta.env.BASE_URL;

/** Tempelkan base deploy (mis. /KopiVision_ID/) ke path aset publik. */
export function aset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${AKAR_ASET}${path.slice(1)}`;
}
