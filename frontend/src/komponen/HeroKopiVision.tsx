import React from "react";
import { NAMA_MEREK } from "../data/kontenFruitscan";

interface PropertiHeroKopiVision {
  saatPindah: () => void;
}

export function HeroKopiVision({ saatPindah }: PropertiHeroKopiVision) {
  return (
    <section id="beranda" className="hero-kopivision" aria-labelledby="judul-hero-kopivision">
      <div className="hero-kopivision-latar" aria-hidden="true" />
      <div className="hero-kopivision-lapisan" aria-hidden="true" />
      <div className="wadah-konten hero-kopivision-isi">
        <p className="eyebrow-kopivision">{NAMA_MEREK} · PENGOLAHAN CITRA KOPI</p>
        <h1 id="judul-hero-kopivision">
          Baca warna buah.
          <br />
          <span>Temukan saat panen.</span>
        </h1>
        <p className="hero-kopivision-deskripsi">
          Dari satu foto ranting kopi, KopiVision ID memetakan tiap buah dan membantu membaca fase
          kematangannya dengan lebih terukur.
        </p>
        <div className="hero-kopivision-aksi">
          <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
            Mulai Deteksi
          </button>
          <a className="tautan-hero-kopivision" href="#fase-kopi">
            Lihat lima fase <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>
      <div className="hero-kopivision-bawah" aria-label="Ringkasan kemampuan KopiVision ID">
        <span>Segmentasi per buah</span>
        <span>RGB · HSV · CIELAB</span>
        <span>Lima fase kematangan</span>
      </div>
    </section>
  );
}
