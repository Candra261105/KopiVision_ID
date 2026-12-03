import React from "react";
import { DAFTAR_ANGGOTA } from "../data/kontenFruitscan";

export function BagianAnggota() {
  return (
    <section id="kelompok" className="seksi-kelompok" aria-labelledby="judul-anggota">
      <div className="wadah-konten">
        <div className="kepala-anggota">
          <p className="label-bagian-kopivision">07 / DI BALIK LAYAR</p>
          <h2 id="judul-anggota" className="judul-kelompok-tengah">
            <span>Anggota</span>
            <span className="aksen-limau">Kelompok</span>
          </h2>
          <p className="catatan-kepala-anggota">
            Empat orang di balik KopiVision ID. Nama dan NPM dapat diperbarui pada data kelompok.
          </p>
        </div>

        <div className="kisi-anggota">
          {DAFTAR_ANGGOTA.map((anggota, indeks) => (
            <article key={`${anggota.nama}-${indeks}`} className="kartu-anggota">
              <div className="kotak-ilustrasi-anggota">
                <img src={anggota.foto} alt="" loading="lazy" aria-hidden="true" />
                <span className="nomor-anggota" aria-hidden="true">
                  {String(indeks + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="pil-identitas-anggota">
                <span className="nama-anggota">{anggota.nama}</span>
                <span className="npm-anggota">{anggota.npm}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="catatan-foto-anggota">
          Foto latar adalah suasana kebun dan panen kopi, bukan potret anggota.
        </p>
      </div>
    </section>
  );
}
