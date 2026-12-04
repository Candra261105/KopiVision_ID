import { aset } from "../aset";
import React from "react";
import { PanelPratinjauLaporan } from "./PanelPratinjauLaporan";

interface PropertiBagianPenjelasanDeteksi {
  saatPindah: () => void;
}

const KELUARAN = [
  { nomor: "01", teks: "Kontur setiap buah" },
  { nomor: "02", teks: "Warna di tiga ruang" },
  { nomor: "03", teks: "Fase kematangan" },
];

export function BagianPenjelasanDeteksi({ saatPindah }: PropertiBagianPenjelasanDeteksi) {
  return (
    <section
      id="penjelasan-deteksi"
      className="seksi-showcase bagian-penjelasan-deteksi showcase-deteksi-editorial"
      aria-labelledby="judul-penjelasan-deteksi"
    >
      <div className="wadah-konten showcase-deteksi-grid">
        <div className="isi-penjelasan-deteksi showcase-deteksi-copy">
          <p className="pil-bagian">Hasil yang dibaca</p>
          <h2 id="judul-penjelasan-deteksi">
            Lihat buahnya.
            <br />
            <em className="tulisan-script">Baca fasenya.</em>
          </h2>
          <p>
            Unggah foto atau gunakan kamera perangkat. KopiVision ID memetakan bentuk tiap buah,
            membaca warnanya, lalu menyusun informasi kematangan untuk Anda periksa.
          </p>
          <ul className="showcase-daftar">
            {KELUARAN.map((item) => (
              <li key={item.nomor}>
                <span>{item.nomor}</span>
                {item.teks}
              </li>
            ))}
          </ul>
          <button type="button" className="tombol-krem-kopivision" onClick={saatPindah}>
            Buka studio deteksi <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div className="visual-penjelasan-deteksi showcase-deteksi-media">
          <img
            src={aset("/media/samples/sample-mixed.jpg")}
            alt="Buah kopi dengan beberapa fase kematangan"
            loading="lazy"
            decoding="async"
          />
          <PanelPratinjauLaporan varian="showcase" />
          <p className="showcase-catatan">
            Pratinjau antarmuka. Hasil akhir mengikuti foto yang Anda unggah.
          </p>
        </div>
      </div>
    </section>
  );
}
