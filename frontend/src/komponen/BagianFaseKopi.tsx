import React from "react";
import { WARNA_KELAS } from "../api";
import { DAFTAR_FASE_KOPI } from "../data/kontenFruitscan";
import type { KodeKelasKematangan } from "../tipe";

const AKSI_FASE: Record<KodeKelasKematangan, string> = {
  unripe: "BIARKAN MATANG",
  semi_ripe: "BIARKAN MATANG",
  ripe: "PETIK SEKARANG",
  overripe: "SORTIR SEGERA",
  dry: "PISAHKAN KERING",
};

export function BagianFaseKopi() {
  return (
    <section id="fase-kopi" className="seksi-fase" aria-labelledby="judul-fase-kopi">
      <div className="fase-pin">
        <div className="wadah-konten">
          <div className="kepala-fase">
            <p className="label-bagian-kopivision label-bagian-gelap">06 / FASE KEMATANGAN</p>
            <div className="fase-judul-baris">
              <h2 id="judul-fase-kopi" className="judul-seksi-kiri">
                5 Fase Kematangan Kopi
              </h2>
              <div className="fase-progres-pil" aria-hidden="true">
                <span>GULIR ATAU KLIK KARTU ·</span>
                <span className="fase-progres-angka">0%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="fase-viewport">
          <div className="kisi-fase fase-track">
            {DAFTAR_FASE_KOPI.map((fase, indeks) => (
              <article
                key={fase.kode}
                tabIndex={0}
                aria-label={`Fase ${fase.judul}. Klik untuk memusatkan kartu ini.`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    event.currentTarget.click();
                  }
                }}
                className={`kartu-fase kartu-fase--${fase.kode}${
                  fase.posisiTeks === "kiri" ? " teks-kiri" : ""
                }`}
              >
                <div className="bingkai-daun-fase">
                  <img src={fase.gambar} alt={`Buah kopi fase ${fase.judul}`} loading="lazy" />
                </div>

                <div className="isi-fase">
                  <div className="fase-meta-baris">
                    <span className="fase-status-pil">
                      <span
                        className="fase-status-titik"
                        style={{ backgroundColor: WARNA_KELAS[fase.kode] }}
                        aria-hidden="true"
                      />
                      {AKSI_FASE[fase.kode]}
                    </span>
                    <p className="fase-kode">
                      {String(indeks + 1).padStart(2, "0")} / {fase.kode.replace("_", " ")}
                    </p>
                  </div>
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
