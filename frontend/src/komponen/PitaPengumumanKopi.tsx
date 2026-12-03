import React from "react";

interface PropertiPitaPengumumanKopi {
  saatPindah: () => void;
}

export function PitaPengumumanKopi({ saatPindah }: PropertiPitaPengumumanKopi) {
  return (
    <aside className="pita-pengumuman-kopi" aria-label="Pengumuman KopiVision ID">
      <p>Mulai dari satu foto buah kopi.</p>
      <button type="button" className="tautan-pita-pengumuman" onClick={saatPindah}>
        Buka deteksi <span aria-hidden="true">↗</span>
      </button>
    </aside>
  );
}
