import React, { useEffect, useRef } from "react";
import { aset } from "../aset";
import { KEUNGGULAN_HERO } from "../data/kontenKopivision";
import { IkonKacaPembesar, IkonPerisai, IkonPetir } from "./IkonVektor";

function ikonKeunggulan(id: (typeof KEUNGGULAN_HERO)[number]["id"]) {
  if (id === "area") return <IkonKacaPembesar />;
  if (id === "warna") return <IkonPetir />;
  return <IkonPerisai />;
}

export function BagianBeranda() {
  const latarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const elemen = latarRef.current;
    if (!elemen || typeof window === "undefined") return;

    const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (kurangiGerak) return;

    let idFrame = 0;

    const perbaruiParallax = () => {
      idFrame = 0;
      const geser = Math.min(window.scrollY * 0.14, 72);
      elemen.style.transform = `translate3d(0, ${geser.toFixed(1)}px, 0) scale(1.06)`;
    };

    const saatScroll = () => {
      if (idFrame === 0) {
        idFrame = window.requestAnimationFrame(perbaruiParallax);
      }
    };

    perbaruiParallax();
    window.addEventListener("scroll", saatScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", saatScroll);
      if (idFrame !== 0) {
        window.cancelAnimationFrame(idFrame);
      }
    };
  }, []);

  return (
    <section id="beranda" className="seksi-beranda">
      <div
        ref={latarRef}
        className="latar-beranda"
        style={{ backgroundImage: `url("${aset("/media/hero/hero-7.jpg")}")` }}
        aria-hidden="true"
      />
      <div className="lapisan-gelap-beranda" aria-hidden="true" />

      <div className="wadah-konten isi-beranda">
        <h1 className="judul-beranda">
          DETEKSI WARNA
          <br />
          PADA <span className="aksen-limau">BUAH ANDA</span>
        </h1>
      </div>

      <div className="pil-keunggulan-beranda" role="list" aria-label="Keunggulan KopiVision ID">
        {KEUNGGULAN_HERO.map((item) => (
          <div key={item.id} className="item-keunggulan" role="listitem">
            {ikonKeunggulan(item.id)}
            <div className="teks-keunggulan">
              <span>{item.baris1}</span>
              <span>{item.baris2}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
