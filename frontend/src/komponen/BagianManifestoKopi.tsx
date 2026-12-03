import React from "react";

export function BagianManifestoKopi() {
  return (
    <section className="bagian-manifesto-kopi manifesto-editorial" aria-labelledby="judul-manifesto-kopi">
      <div className="wadah-konten">
        <div className="manifesto-atas">
          <p className="manifesto-editorial-label">02 / MANIFESTO</p>
          <span className="manifesto-kode">KOPI · WARNA · WAKTU</span>
        </div>

        <h2 id="judul-manifesto-kopi">
          <span className="manifesto-baris">Warna bukan sekadar warna.</span>
          <span className="manifesto-baris">
            Ia adalah <em>tanda</em> untuk dibaca.
          </span>
        </h2>

        <div className="manifesto-kaki">
          <p className="manifesto-editorial-catatan">
            KopiVision ID menerjemahkan foto buah kopi menjadi pengamatan yang lebih mudah
            diikuti, tanpa mengubah foto aslinya.
          </p>
          <span className="manifesto-cap" aria-hidden="true">
            KOPIVISION — ID
          </span>
        </div>
      </div>
    </section>
  );
}
