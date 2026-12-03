import React from "react";
import { PanelPratinjauLaporan } from "./PanelPratinjauLaporan";

interface PropertiBagianPenjelasanDeteksi {
  saatPindah: () => void;
}

export function BagianPenjelasanDeteksi({ saatPindah }: PropertiBagianPenjelasanDeteksi) {
  return (
    <section
      id="penjelasan-deteksi"
      className="bagian-penjelasan-deteksi showcase-deteksi-editorial"
      aria-labelledby="judul-penjelasan-deteksi"
    >
      <div className="wadah-konten showcase-deteksi-grid">
        <div className="isi-penjelasan-deteksi showcase-deteksi-copy">
          <p className="label-bagian-kopivision">HASIL YANG DIBACA</p>
          <h2 id="judul-penjelasan-deteksi">Lihat buahnya. Baca fasenya.</h2>
          <p>
            Unggah foto atau gunakan kamera perangkat. KopiVision ID membantu memetakan bentuk tiap
            buah, membaca warnanya, lalu menyusun informasi kematangan untuk Anda periksa.
          </p>
          <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
            Buka Halaman Deteksi <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="visual-penjelasan-deteksi showcase-deteksi-media">
          <img src="/media/samples/sample-mixed.jpg" alt="Buah kopi dengan beberapa fase kematangan" loading="lazy" />
          <PanelPratinjauLaporan varian="showcase" />
        </div>
      </div>
    </section>
  );
}
