import React from "react";
import { NAMA_MEREK } from "../data/kontenFruitscan";
import { PanelPratinjauLaporan } from "./PanelPratinjauLaporan";

interface PropertiHeroKopiVision {
  saatPindah: () => void;
}

const PITA_HERO = [
  "Segmentasi per buah",
  "RGB · HSV · CIELAB",
  "Lima fase kematangan",
  "Foto menjadi peta warna",
];

export function HeroKopiVision({ saatPindah }: PropertiHeroKopiVision) {
  return (
    <section
      id="beranda"
      className="hero-kopivision hero-editorial-split"
      aria-labelledby="judul-hero-kopivision"
    >
      <div className="wadah-konten hero-editorial-grid">
        <div className="hero-kopivision-isi hero-editorial-copy">
          <p className="eyebrow-kopivision">
            <span className="hero-eyebrow-titik" aria-hidden="true" />
            {NAMA_MEREK} / PENGOLAHAN CITRA KOPI
          </p>
          <h1 id="judul-hero-kopivision">
            <span className="hero-baris-script">Baca buahnya.</span>
            <span className="hero-baris">Pahami</span>
            <span className="hero-baris hero-baris--outline">panennya.</span>
          </h1>
          <p className="hero-kopivision-deskripsi">
            Satu foto ranting kopi menjadi peta bentuk, warna, dan fase kematangan. Bukan dugaan
            mata, tetapi jejak piksel yang bisa Anda periksa.
          </p>
          <div className="hero-kopivision-aksi">
            <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
              Mulai Deteksi <span aria-hidden="true">↗</span>
            </button>
            <a className="tautan-hero-kopivision" href="#fase-kopi">
              Lihat lima fase <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-editorial-catatan">
            <span className="hero-catatan-nomor">01</span>
            <p>Foto masuk. Bentuk dipetakan. Warna dibaca.</p>
          </div>
        </div>

        <div className="hero-editorial-media" aria-label="Komposisi foto kopi dan pratinjau laporan">
          <span className="hero-editorial-stempel">KEBUN / 01</span>
          <span className="hero-editorial-jam">PCT 106 — 2026</span>

          <figure className="hero-editorial-image hero-editorial-image--back">
            <img src="/media/hero/hero-6.jpg" alt="" aria-hidden="true" />
          </figure>
          <figure className="hero-editorial-image hero-editorial-image--front">
            <img src="/media/hero/hero-1.jpg" alt="Ceri kopi merah dan hijau di ranting" />
          </figure>
          <figure className="hero-editorial-image hero-editorial-image--kecil">
            <img
              src="/media/phases/action-view.jpg"
              alt="Buah kopi merah yang siap dipetik"
              loading="lazy"
            />
          </figure>

          <PanelPratinjauLaporan varian="hero" />

          <img className="hero-biji hero-biji--satu" src="/media/beans/bean-1.webp" alt="" aria-hidden="true" />
          <img className="hero-biji hero-biji--dua" src="/media/beans/bean-3.webp" alt="" aria-hidden="true" />
          <img className="hero-biji hero-biji--tiga" src="/media/beans/bean-6.webp" alt="" aria-hidden="true" />
        </div>
      </div>

      <div className="hero-editorial-pita" aria-hidden="true">
        <div className="hero-editorial-pita-track">
          {[...PITA_HERO, ...PITA_HERO].map((teks, indeks) => (
            <span key={`${teks}-${indeks}`}>
              {teks}
              <span className="hero-pita-bintang">✳</span>
            </span>
          ))}
        </div>
      </div>

      <div className="wadah-konten hero-kopivision-bawah" aria-label="Ringkasan kemampuan KopiVision ID">
        <span>Segmentasi per buah</span>
        <span>RGB · HSV · CIELAB</span>
        <span>Lima fase kematangan</span>
      </div>
    </section>
  );
}
