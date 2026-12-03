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
            <span className="hero-baris hero-baris--oranye">Pahami</span>
            <span className="hero-baris">panennya.</span>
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
          <div className="hero-kolase-kartu">
            <figure className="hero-editorial-image hero-editorial-image--front">
              <img src="/media/hero/hero-1.jpg" alt="Ceri kopi merah dan hijau di ranting" />
              <span className="hero-foto-kapsul">DOMPOLAN LAPANGAN</span>
            </figure>
            <figure className="hero-editorial-image hero-editorial-image--back">
              <img src="/media/hero/hero-6.jpg" alt="" aria-hidden="true" />
              <span className="hero-foto-kapsul">UNRIPE · SEMI-RIPE</span>
            </figure>
            <figure className="hero-editorial-image hero-editorial-image--kecil">
              <img
                src="/media/phases/action-view.jpg"
                alt="Buah kopi merah yang siap dipetik"
                loading="lazy"
              />
              <span className="hero-foto-kapsul">RIPE · SIAP PETIK</span>
            </figure>
            <div className="hero-kolase-panel">
              <PanelPratinjauLaporan varian="hero" />
            </div>
          </div>

          <span className="hero-biji-lapisan hero-biji-lapisan--satu" aria-hidden="true">
            <img className="hero-biji hero-biji--satu" src="/media/beans/bean-1.webp" alt="" />
          </span>
          <span className="hero-biji-lapisan hero-biji-lapisan--dua" aria-hidden="true">
            <img className="hero-biji hero-biji--dua" src="/media/beans/bean-3.webp" alt="" />
          </span>
          <span className="hero-biji-lapisan hero-biji-lapisan--tiga" aria-hidden="true">
            <img className="hero-biji hero-biji--tiga" src="/media/beans/bean-6.webp" alt="" />
          </span>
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
