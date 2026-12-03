import React from "react";
import { DAFTAR_FASE_KOPI } from "../data/kontenFruitscan";

export function BagianFaseKopi() {
  return (
    <section id="fase-kopi" className="seksi-fase" aria-labelledby="judul-fase-kopi">
      <div className="wadah-konten">
        <div className="kepala-fase">
          <p className="label-bagian-kopivision">06 / FASE KEMATANGAN</p>
          <div className="fase-judul-baris">
            <h2 id="judul-fase-kopi" className="judul-seksi-kiri">
              5 Fase Kematangan Kopi
            </h2>
            <p className="subjudul-fase">
              Klasifikasi visual kulit buah kopi dari mentah hingga kering sesuai acuan analisis
              warna RGB, HSV, dan CIELAB.
            </p>
          </div>
        </div>

        <div className="kisi-fase">
          {DAFTAR_FASE_KOPI.map((fase, indeks) => (
            <article
              key={fase.kode}
              className={`kartu-fase kartu-fase--${fase.kode}${
                fase.posisiTeks === "kiri" ? " teks-kiri" : ""
              }`}
            >
              <div className="bingkai-daun-fase">
                <img src={fase.gambar} alt={`Buah kopi fase ${fase.judul}`} loading="lazy" />
                <span className="fase-nomor" aria-hidden="true">
                  {String(indeks + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="isi-fase">
                <p className="fase-kode">{fase.kode.replace("_", " ")}</p>
                <h3 className="judul-kartu-fase">{fase.judul}</h3>
                <p className="deskripsi-kartu-fase">{fase.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
