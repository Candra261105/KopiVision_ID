import React from "react";

interface PropertiTepiGelombang {
  atas: string;
  bawah: string;
  tinggi?: number;
  kelas?: string;
}

// Tepi bergelombang halus seperti referensi, bukan garis patah-patah.
const JALUR =
  "M0,58 C150,18 300,86 470,54 C640,22 780,88 960,56 C1140,24 1290,82 1440,42 L1440,120 L0,120 Z";

export function TepiGelombang({ atas, bawah, tinggi = 70, kelas = "" }: PropertiTepiGelombang) {
  return (
    <div
      className={`tepi-gelombang ${kelas}`.trim()}
      style={{ background: atas, height: `${tinggi}px` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" focusable="false">
        <path d={JALUR} fill={bawah} />
      </svg>
    </div>
  );
}
