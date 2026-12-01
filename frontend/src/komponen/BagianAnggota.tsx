import React from "react";
import { DAFTAR_ANGGOTA } from "../data/kontenFruitscan";
import { IlustrasiKartuAnggota } from "./IkonVektor";

export function BagianAnggota() {
  return (
    <section id="kelompok" className="seksi-kelompok" aria-labelledby="judul-anggota">
      <div className="wadah-konten">
        <h2 id="judul-anggota" className="judul-kelompok-tengah">
          Anggota <span className="aksen-limau">Kelompok</span>
        </h2>

        <div className="kisi-anggota">
          {DAFTAR_ANGGOTA.map((anggota, indeks) => (
            <article key={`${anggota.nama}-${indeks}`} className="kartu-anggota">
              <div className="kotak-ilustrasi-anggota">
                <IlustrasiKartuAnggota />
              </div>

              <div className="pil-identitas-anggota">
                <span className="nama-anggota">{anggota.nama}</span>
                <span className="npm-anggota">{anggota.npm}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="pita-bawah-kelompok" aria-hidden="true" />
    </section>
  );
}
