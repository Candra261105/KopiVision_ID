import React from "react";
import { DESKRIPSI_KOPI_ARABIKA } from "../data/kontenFruitscan";

interface PropertiBagianCeritaKopi {
  saatBukaInfo: (kunciModal: string) => void;
}

export function BagianCeritaKopi({ saatBukaInfo }: PropertiBagianCeritaKopi) {
  return (
    <section id="jenis-buah" className="bagian-cerita-kopi" aria-labelledby="judul-cerita-kopi">
      <div className="wadah-konten kisi-cerita-kopi">
        <div className="visual-cerita-kopi">
          <img src="/media/hero/hero-8.jpg" alt="Biji kopi Arabika sangrai" loading="lazy" />
          <span>ARABIKA · DARI KEBUN KE CANGKIR</span>
        </div>
        <div className="isi-cerita-kopi">
          <p className="label-bagian-kopivision">MENGAPA KEMATANGAN?</p>
          <h2 id="judul-cerita-kopi">Kopi yang baik dimulai dari buah yang dipilih dengan baik.</h2>
          <p>{DESKRIPSI_KOPI_ARABIKA}</p>
          <button type="button" className="tautan-teks-kopivision" onClick={() => saatBukaInfo("selengkapnya-arabika")}>
            Baca tentang Arabika <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
