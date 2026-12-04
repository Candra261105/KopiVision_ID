import { aset } from "../aset";
import React from "react";
import { WARNA_KELAS } from "../api";
import { DAFTAR_FASE_KOPI } from "../data/kontenFruitscan";
import type { KodeKelasKematangan } from "../tipe";

const AKSI_FASE: Record<KodeKelasKematangan, string> = {
  unripe: "Biarkan matang",
  semi_ripe: "Pantau warna",
  ripe: "Petik sekarang",
  overripe: "Sortir segera",
  dry: "Pisahkan kering",
};

const URUTAN: KodeKelasKematangan[] = ["unripe", "semi_ripe", "ripe", "overripe", "dry"];

export function BagianFaseKopi() {
  const faseTerurut = [...DAFTAR_FASE_KOPI].sort(
    (a, b) => URUTAN.indexOf(a.kode) - URUTAN.indexOf(b.kode),
  );
  const total = faseTerurut.length + 1;

  return (
    <section id="fase-kopi" className="seksi-fase" aria-labelledby="judul-fase-kopi">
      <div className="fase-pin">
        <div className="wadah-konten kepala-fase">
          <p className="pil-bagian">Spektrum kematangan</p>
          <div className="fase-judul-baris">
            <h2 id="judul-fase-kopi" className="judul-seksi-kiri" aria-label="5 Fase Kematangan Kopi">
              Dibuat untuk <em className="tulisan-script">membaca ceri.</em>
            </h2>
            <p className="fase-progres-pil" aria-hidden="true">
              <span className="fase-progres-angka">01 / 06</span>
            </p>
          </div>
        </div>

        <div className="fase-viewport">
          <div className="fase-track">
            {faseTerurut.map((fase, indeks) => (
              <article
                key={fase.kode}
                className={`kartu-fase kartu-fase--${fase.kode}${
                  fase.posisiTeks === "kiri" ? " teks-kiri" : ""
                }`}
              >
                <div className="fase-foto">
                  <img
                    src={fase.gambar}
                    alt={`Buah kopi fase ${fase.judul}`}
                    width="640"
                    height="640"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="fase-panel">
                  <div className="fase-meta-baris">
                    <span className="fase-status-pil">
                      <span
                        className="fase-status-titik"
                        style={{ backgroundColor: WARNA_KELAS[fase.kode] }}
                        aria-hidden="true"
                      />
                      {AKSI_FASE[fase.kode]}
                    </span>
                    <span className="fase-kode">
                      {String(indeks + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="judul-kartu-fase">
                    <button
                      type="button"
                      className="fase-pilih"
                      aria-label={`Pusatkan fase ${fase.judul}`}
                    >
                      {fase.judul.split(" (")[0]}
                    </button>
                  </h3>
                  <p className="deskripsi-kartu-fase">{fase.deskripsi}</p>
                  <span className="tautan-kartu" aria-hidden="true">
                    Lihat fase <span>→</span>
                  </span>
                </div>
              </article>
            ))}

            <article className="kartu-fase kartu-fase--laporan">
              <div className="fase-foto">
                <img
                  src={aset("/media/samples/sample-mixed.jpg")}
                  alt="Beberapa buah kopi dengan fase kematangan berbeda"
                  width="640"
                  height="640"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="fase-panel">
                <div className="fase-meta-baris">
                  <span className="fase-status-pil">
                    <span
                      className="fase-status-titik"
                      style={{ backgroundColor: "#ef6f2e" }}
                      aria-hidden="true"
                    />
                    Hasil per buah
                  </span>
                  <span className="fase-kode">
                    {String(total).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="judul-kartu-fase">Laporan yang bisa dibuka.</h3>
                <p className="deskripsi-kartu-fase">
                  Setiap buah punya barisnya sendiri: kontur, tiga bacaan warna, fase, dan catatan
                  yang perlu dicek ulang. Klik bagian dalam poligon untuk berpindah buah.
                </p>
                <a className="tautan-kartu" href="/deteksi">
                  Buka studio <span>→</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
