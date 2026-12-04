import React from "react";
import { DAFTAR_ANGGOTA } from "../data/kontenFruitscan";
import { TepiGelombang } from "./TepiGelombang";

export function BagianAnggota() {
  return (
    <section id="kelompok" className="seksi-anggota" aria-labelledby="judul-anggota">
      <TepiGelombang atas="var(--kv-gelap)" bawah="var(--kv-oranye)" tinggi={70} />
      <div className="anggota-pin">
        <div className="wadah-konten kepala-anggota">
          <p className="pil-bagian pil-gelap">Di balik layar</p>
          <div className="anggota-judul-baris">
            <h2 id="judul-anggota">
              Empat orang, <em className="tulisan-script">satu alat baca.</em>
            </h2>
            <p className="catatan-anggota">
              Nama, NPM, dan foto masih placeholder sampai data kelompok diisi.
            </p>
          </div>
        </div>

        <div className="wadah-konten anggota-viewport">
          <div className="anggota-track">
            {DAFTAR_ANGGOTA.map((anggota, indeks) => (
              <article className="kartu-anggota" key={`${anggota.nama}-${indeks}`}>
                <div className="foto-anggota">
                  <img
                    src={anggota.foto}
                    alt={`Foto placeholder anggota ${indeks + 1}`}
                    width="700"
                    height="875"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="label-placeholder">Foto placeholder</span>
                  <span className="nomor-anggota" aria-hidden="true">
                    {String(indeks + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="isi-anggota">
                  <span className="tag-anggota">Anggota {String(indeks + 1).padStart(2, "0")}</span>
                  <h3>{anggota.nama}</h3>
                  <p className="npm-anggota">{anggota.npm}</p>
                  <p className="peran-anggota">{anggota.peran}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="anggota-raksasa" aria-hidden="true">
          Anggota
        </div>
      </div>
      <TepiGelombang atas="var(--kv-oranye)" bawah="var(--kv-gelap)" tinggi={70} />
    </section>
  );
}
