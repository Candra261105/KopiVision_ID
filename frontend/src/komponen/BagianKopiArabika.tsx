import { aset } from "../aset";
import React from "react";
import { DESKRIPSI_KOPI_ARABIKA } from "../data/kontenKopivision";

interface PropertiBagianKopiArabika {
  saatBukaInfo: (kunciModal: string) => void;
}

export function BagianKopiArabika({ saatBukaInfo }: PropertiBagianKopiArabika) {
  return (
    <section id="jenis-buah" className="seksi-arabika">
      <div className="wadah-konten">
        <h2 className="judul-seksi-kiri">Kopi Arabika</h2>

        <article className="kartu-arabika">
          <div className="bingkai-foto-arabika">
            <img
              src={aset("/media/hero/hero-8.png")}
              alt="Biji kopi Arabika sangrai"
              loading="lazy"
            />
          </div>

          <div className="kolom-teks-arabika">
            <p className="paragraf-arabika">{DESKRIPSI_KOPI_ARABIKA}</p>
            <button
              type="button"
              className="tombol-pil-hijau"
              onClick={() => saatBukaInfo("selengkapnya-arabika")}
            >
              SELENGKAPNYA
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
