import React from "react";

interface PropertiPitaPengumumanKopi {
  saatPindah: () => void;
}

export function PitaPengumumanKopi({ saatPindah }: PropertiPitaPengumumanKopi) {
  return (
    <aside className="pita-pengumuman-kopi" aria-label="Pengumuman KopiVision ID">
      <div className="pita-pengumuman-isi">
        <span className="pita-titik-status" aria-hidden="true" />
        <p>Mulai dari satu foto buah kopi.</p>
        <span className="pita-pemisah" aria-hidden="true">·</span>
        <button type="button" className="tautan-pita-pengumuman" onClick={saatPindah}>
          Buka deteksi <span aria-hidden="true">↗</span>
        </button>
      </div>
    </aside>
  );
}
