import React from "react";
import { NAMA_MEREK } from "../data/kontenFruitscan";
import { BagianDeteksiBuah } from "../komponen/BagianDeteksiBuah";

interface PropertiHalamanDeteksi {
  saatKembali?: () => void;
}

export function HalamanDeteksi({ saatKembali }: PropertiHalamanDeteksi) {
  return (
    <div className="halaman-deteksi-kopivision">
      <section className="hero-deteksi-kopivision" aria-labelledby="judul-halaman-deteksi">
        <div className="wadah-konten kisi-hero-deteksi">
          <div className="isi-hero-deteksi">
            <button type="button" className="tautan-kembali-deteksi" onClick={saatKembali}>
              <span aria-hidden="true">←</span> Kembali ke {NAMA_MEREK}
            </button>
            <p className="label-bagian-kopivision">RUANG ANALISIS</p>
            <h1 id="judul-halaman-deteksi">Deteksi Buah Kopi</h1>
            <p>
              Unggah satu foto buah kopi atau ambil gambar dari kamera. KopiVision ID akan memetakan
              bentuk tiap buah dan menyajikan fase kematangan yang perlu Anda periksa.
            </p>
            <div className="daftar-keluaran-deteksi" aria-label="Keluaran analisis">
              <span>01 · Kontur buah</span>
              <span>02 · Fase kematangan</span>
              <span>03 · Ruang warna</span>
            </div>
          </div>
          <div className="visual-hero-deteksi">
            <img src="/media/phases/action-view.jpg" alt="Buah kopi pada cabang untuk dianalisis" />
            <span>Foto lapangan · siap dianalisis</span>
          </div>
        </div>
      </section>

      <BagianDeteksiBuah />
    </div>
  );
}
