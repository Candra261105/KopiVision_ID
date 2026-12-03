import React from "react";

interface PropertiTepiSobek {
  atas: string;
  bawah: string;
  tinggi?: number;
}

// Titik jitter tetap supaya tepi terlihat seperti kertas disobek, bukan gelombang rapi.
const JITTER = [
  74, 58, 67, 49, 62, 71, 52, 65, 44, 57, 69, 50, 63, 74, 55, 66, 47, 60, 72, 53, 64, 45, 58, 70,
  51, 65, 56, 69, 48, 61, 73, 54, 66, 46, 59, 71, 52, 64, 55, 68, 49, 60, 74, 57,
];

function buatJalur(): string {
  const lebar = 1440;
  const langkah = lebar / (JITTER.length - 1);
  const titik = JITTER.map((y, i) => `${(i * langkah).toFixed(1)},${y}`).join(" L");
  return `M0,${JITTER[0]} L${titik} L${lebar},${JITTER[JITTER.length - 1]} L${lebar},100 L0,100 Z`;
}

const JALUR = buatJalur();

export function TepiSobek({ atas, bawah, tinggi = 72 }: PropertiTepiSobek) {
  return (
    <div
      className="tepi-sobek"
      style={{ background: atas, height: `${tinggi}px` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" focusable="false">
        <path d={JALUR} fill={bawah} />
      </svg>
    </div>
  );
}
