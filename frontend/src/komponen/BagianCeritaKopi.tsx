import React from "react";
import { CATATAN_CERITA, DESKRIPSI_KOPI_ARABIKA } from "../data/kontenKopivision";

interface PropertiBagianCeritaKopi {
  saatBukaInfo: (kunciModal: string) => void;
}

const KOLOM_CATATAN = [CATATAN_CERITA.slice(0, 4), CATATAN_CERITA.slice(4)];

function JalurCatatan({ catatan, salinan }: { catatan: typeof CATATAN_CERITA; salinan?: boolean }) {
  return (
    <div className="jalur-catatan" aria-hidden={salinan ? "true" : undefined}>
      {catatan.map((item) => (
        <article className="kartu-catatan" key={`${salinan ? "ulang-" : ""}${item.tag}`}>
          <span className="tag-catatan">{item.tag}</span>
          <p>{item.teks}</p>
        </article>
      ))}
    </div>
  );
}

export function BagianCeritaKopi({ saatBukaInfo }: PropertiBagianCeritaKopi) {
  return (
    <section id="jenis-buah" className="seksi-cerita" aria-labelledby="judul-cerita-kopi">
      <div className="wadah-konten kisi-cerita">
        <div className="cerita-kiri">
          <p className="pil-bagian">Cerita kopi</p>
          <h2 id="judul-cerita-kopi">
            Dari bunga <em className="tulisan-script">ke ceri.</em>
          </h2>
          <p className="cerita-deskripsi">{DESKRIPSI_KOPI_ARABIKA}</p>
          <div className="cerita-aksi">
            <button
              type="button"
              className="tombol-krem-kopivision"
              onClick={() => saatBukaInfo("selengkapnya-arabika")}
            >
              Baca tentang Arabika
            </button>
            <a className="tombol-garis-kopivision" href="#fase-kopi">
              Lihat fase <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="cerita-kaki">
            <span className="titik-oranye" aria-hidden="true" />
            5 fase · 3 ruang warna · 1 foto
          </p>
        </div>

        <div className="cerita-kolom" aria-label="Catatan tentang ceri kopi">
          {KOLOM_CATATAN.map((catatan, indeks) => (
            <div className={`kolom-catatan kolom-catatan--${indeks + 1}`} key={indeks}>
              <JalurCatatan catatan={catatan} />
              <JalurCatatan catatan={catatan} salinan />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
