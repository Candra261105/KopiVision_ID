import React, { useEffect } from "react";
import { NAMA_MEREK } from "../data/kontenKopivision";
import { BagianDeteksiBuah } from "../komponen/BagianDeteksiBuah";

interface PropertiHalamanDeteksi {
  saatKembali?: () => void;
}

export function HalamanDeteksi({ saatKembali }: PropertiHalamanDeteksi) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="halaman-deteksi-kopivision">
      <section className="hero-deteksi-kopivision" aria-labelledby="judul-halaman-deteksi">
        <div className="wadah-konten kisi-hero-deteksi">
          <div className="isi-hero-deteksi">
            <button type="button" className="tautan-kembali-deteksi" onClick={saatKembali}>
              <span aria-hidden="true">←</span> Kembali ke Beranda
            </button>
            <p className="label-bagian-kopivision">04 / STUDIO INSPEKSI KOPIVISION ID</p>
            <h1 id="judul-halaman-deteksi">Deteksi Buah Kopi</h1>
            <p>
              Unggah satu foto buah kopi atau ambil gambar dari kamera. KopiVision ID akan memetakan
              bentuk tiap buah dan menyajikan fase kematangan yang perlu Anda periksa.
            </p>
          </div>
        </div>
      </section>

      <BagianDeteksiBuah />
    </div>
  );
}
