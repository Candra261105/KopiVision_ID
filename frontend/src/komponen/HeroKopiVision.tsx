import React, { useCallback, useEffect, useRef, useState } from "react";
import { aset } from "../aset";
import { SLIDE_HERO } from "../data/kontenFruitscan";
import { TepiGelombang } from "./TepiGelombang";

interface PropertiHeroKopiVision {
  saatPindah: () => void;
}

const JEDA_SLIDE_MS = 5000;

/** Jarak terpendek pada lingkaran: -2..2 untuk lima foto, supaya kartu berputar ke arah terdekat. */
function jarakPutar(posisi: number, aktif: number, jumlah: number): number {
  const setengah = Math.floor(jumlah / 2);
  return ((posisi - aktif + jumlah + setengah) % jumlah) - setengah;
}

export function HeroKopiVision({ saatPindah }: PropertiHeroKopiVision) {
  const [indeks, setIndeks] = useState(0);
  const [berhenti, setBerhenti] = useState(false);
  const indeksRef = useRef(0);
  const daerahRef = useRef<HTMLDivElement | null>(null);
  const slide = SLIDE_HERO[indeks];

  const ganti = useCallback((tujuan: number) => {
    const lama = indeksRef.current;
    const baru = ((tujuan % SLIDE_HERO.length) + SLIDE_HERO.length) % SLIDE_HERO.length;
    if (baru === lama) return;
    indeksRef.current = baru;
    setIndeks(baru);
  }, []);

  const geser = useCallback((arah: number) => ganti(indeksRef.current + arah), [ganti]);

  useEffect(() => {
    if (berhenti) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pengatur = window.setInterval(() => {
      if (document.visibilityState === "hidden") return;
      ganti(indeksRef.current + 1);
    }, JEDA_SLIDE_MS);
    return () => window.clearInterval(pengatur);
  }, [berhenti, ganti]);

  function tanganiTombol(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      geser(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      geser(1);
    }
  }

  return (
    <section id="beranda" className="hero-kopivision" aria-labelledby="judul-hero-kopivision">
      <div className="hero-ornamen" aria-hidden="true">
        {[1, 2, 3, 6].map((nomor, urutan) => (
          <span className={`hero-biji-lapisan hero-biji-lapisan--${urutan + 1}`} key={nomor}>
            <img className="hero-biji" src={aset(`/media/beans/bean-${nomor}.webp`)} alt="" width="72" height="80" />
          </span>
        ))}
      </div>

      <div className="wadah-konten hero-grid">
        <div className="hero-copy">
          <p className="hero-chip-baris">
            <span className="hero-chip">LAB PANEN KOPI</span>
            <span className="hero-chip">SORTASI DARI FOTO</span>
          </p>
          <h1 id="judul-hero-kopivision">
            <span className="hero-baris-script">Kenali cerinya…</span>
            <span>Sebelum petik.</span>
          </h1>
          <p className="hero-deskripsi">
            Satu foto ranting. Setiap buah dipetakan konturnya, dibaca warnanya di RGB, HSV, dan
            CIELAB, lalu ditandai fase kematangannya. Anda yang memutuskan petikan.
          </p>
          <div className="hero-aksi">
            <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
              Mulai Deteksi
            </button>
            <a className="tombol-garis-kopivision" href="#fase-kopi">
              Lihat lima fase <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero-bukti">
            <strong>5</strong>
            <span>
              fase dibaca dari satu foto
              <small>kontur per buah · 3 ruang warna</small>
            </span>
          </div>
          <p className="hero-lokasi">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="10" r="2.6" fill="currentColor" />
            </svg>
            Dikembangkan untuk kebun kopi Indonesia
          </p>
        </div>

        <div
          className="hero-media"
          ref={daerahRef}
          onPointerEnter={() => setBerhenti(true)}
          onPointerLeave={() => setBerhenti(false)}
          onFocus={() => setBerhenti(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setBerhenti(false);
          }}
        >
          <div
            className="hero-korsel"
            role="group"
            aria-roledescription="carousel"
            aria-label="Foto lapangan kopi, berganti otomatis setiap lima detik"
            tabIndex={0}
            onKeyDown={tanganiTombol}
          >
            <figure className="hero-bingkai hero-panggung" aria-live="off">
              {SLIDE_HERO.map((item, urutan) => {
                const posisi = jarakPutar(urutan, indeks, SLIDE_HERO.length);
                const aktif = posisi === 0;
                return (
                  <img
                    key={item.gambar}
                    className={aktif ? "hero-slide hero-slide--aktif" : "hero-slide"}
                    data-posisi={posisi}
                    src={item.gambar}
                    alt={aktif ? item.alt : ""}
                    aria-hidden={aktif ? undefined : "true"}
                    width="600"
                    height="800"
                    loading={aktif ? "eager" : "lazy"}
                    decoding="async"
                  />
                );
              })}
            </figure>
          </div>
          <div className="hero-keterangan">
            <p>
              <span className="hero-keterangan-judul">{slide.judul}</span>
              <span>{slide.keterangan}</span>
            </p>
            <a href="#fase-kopi">Lihat fasenya →</a>
          </div>
        </div>
      </div>

      <div className="hero-titik-latar" aria-label="Pilih foto">
        {SLIDE_HERO.map((item, urutan) => (
          <button
            key={item.gambar}
            type="button"
            className={urutan === indeks ? "aktif" : ""}
            aria-label={`Tampilkan foto ${urutan + 1}: ${item.judul}`}
            aria-current={urutan === indeks ? "true" : undefined}
            onClick={() => ganti(urutan)}
          />
        ))}
      </div>

      <TepiGelombang atas="var(--kv-paper)" bawah="var(--kv-gelap)" tinggi={78} />
    </section>
  );
}
