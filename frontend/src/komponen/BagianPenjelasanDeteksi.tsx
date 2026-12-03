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
      className="bagian-penjelasan-deteksi showcase-deteksi-editorial"
      aria-labelledby="judul-penjelasan-deteksi"
    >
      <div className="wadah-konten showcase-deteksi-grid">
        <div className="isi-penjelasan-deteksi showcase-deteksi-copy">
          <p className="label-bagian-kopivision">04 / HASIL YANG DIBACA</p>
          <h2 id="judul-penjelasan-deteksi">
            Lihat buahnya.
            <br />
            <span>Baca fasenya.</span>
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
          <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
            Buka Halaman Deteksi <span aria-hidden="true">↗</span>
          </button>
        </div>

        <div className="visual-penjelasan-deteksi showcase-deteksi-media">
          <span className="showcase-label" aria-hidden="true">
            FRAME / 01
          </span>
          <img
            src="/media/samples/sample-mixed.jpg"
            alt="Buah kopi dengan beberapa fase kematangan"
            loading="lazy"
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
