import React from "react";
import { DAFTAR_FASE_KOPI } from "../data/kontenFruitscan";

export function BagianFaseKopi() {
  return (
    <section id="fase-kopi" className="seksi-fase" aria-labelledby="judul-fase-kopi">
      <div className="wadah-lengkung-fase">
        <div className="wadah-konten">
          <div className="kepala-fase">
            <h2 id="judul-fase-kopi" className="judul-seksi-kiri" style={{ marginBottom: 0 }}>
              5 Fase Kematangan Kopi
            </h2>
            <p className="subjudul-fase">
              Klasifikasi visual kulit buah kopi dari mentah hingga kering sesuai acuan analisis warna RGB, HSV, dan CIELAB.
            </p>
          </div>

          <div className="kisi-fase">
            {DAFTAR_FASE_KOPI.map((fase) => (
              <article
                key={fase.kode}
                className={`kartu-fase${fase.posisiTeks === "kiri" ? " teks-kiri" : ""}`}
              >
                <div className="bingkai-daun-fase">
                  <img
                    src={fase.gambar}
                    alt={`Buah kopi fase ${fase.judul}`}
                    loading="lazy"
                  />
                </div>

                <div className="isi-fase">
                  <h3 className="judul-kartu-fase">{fase.judul}</h3>
                  <p className="deskripsi-kartu-fase">{fase.deskripsi}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
