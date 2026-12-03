import React from "react";
import { DESKRIPSI_KOPI_ARABIKA } from "../data/kontenFruitscan";

interface PropertiBagianCeritaKopi {
  saatBukaInfo: (kunciModal: string) => void;
}

export function BagianCeritaKopi({ saatBukaInfo }: PropertiBagianCeritaKopi) {
  return (
    <section id="jenis-buah" className="bagian-cerita-kopi" aria-labelledby="judul-cerita-kopi">
      <div className="wadah-konten kisi-cerita-kopi">
        <figure className="visual-cerita-kopi">
          <img
            src="/media/story/step-1.jpg"
            alt="Dua petani memetik buah kopi di kebun"
            loading="lazy"
          />
          <figcaption className="cerita-kredit">
            Foto suasana panen · atribusi media
          </figcaption>
        </figure>

        <div className="isi-cerita-kopi">
          <p className="label-bagian-kopivision">05 / MENGAPA KEMATANGAN?</p>
          <h2 id="judul-cerita-kopi">
            Kopi yang baik dimulai dari buah yang dipilih dengan baik.
          </h2>
          <p>{DESKRIPSI_KOPI_ARABIKA}</p>
          <button
            type="button"
            className="tautan-teks-kopivision"
            onClick={() => saatBukaInfo("selengkapnya-arabika")}
          >
            Baca tentang Arabika <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
}
