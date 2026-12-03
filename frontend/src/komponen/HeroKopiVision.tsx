import React from "react";
import { NAMA_MEREK } from "../data/kontenFruitscan";
import { PanelPratinjauLaporan } from "./PanelPratinjauLaporan";

interface PropertiHeroKopiVision {
  saatPindah: () => void;
}

export function HeroKopiVision({ saatPindah }: PropertiHeroKopiVision) {
  return (
    <section id="beranda" className="hero-kopivision hero-editorial-split" aria-labelledby="judul-hero-kopivision">
      <div className="wadah-konten hero-editorial-grid">
        <div className="hero-kopivision-isi hero-editorial-copy">
          <p className="eyebrow-kopivision">{NAMA_MEREK} / PENGOLAHAN CITRA KOPI</p>
          <h1 id="judul-hero-kopivision">
            Baca buahnya.
            <br />
            <span>Pahami panennya.</span>
          </h1>
          <p className="hero-kopivision-deskripsi">
            Satu foto ranting kopi menjadi peta bentuk, warna, dan fase kematangan yang bisa Anda
            periksa sebelum panen.
          </p>
          <div className="hero-kopivision-aksi">
            <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
              Mulai Deteksi <span aria-hidden="true">↗</span>
            </button>
            <a className="tautan-hero-kopivision" href="#fase-kopi">
              Lihat lima fase <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-editorial-catatan">Foto masuk. Bentuk dipetakan. Warna dibaca.</p>
        </div>

        <div className="hero-editorial-media" aria-label="Komposisi foto kopi dan pratinjau laporan">
          <div className="hero-editorial-image hero-editorial-image--back" aria-hidden="true">
            <img src="/media/hero/hero-4.jpg" alt="" />
          </div>
          <div className="hero-editorial-image hero-editorial-image--front">
            <img src="/media/hero/hero-6.jpg" alt="Ceri kopi di antara daun untuk ilustrasi proses" />
          </div>
          <PanelPratinjauLaporan varian="hero" />
          <span className="hero-editorial-stempel">KOPI / VISION<br />ID — 01</span>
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
