import React from "react";

type JenisKata = "biasa" | "sorot" | "coret";

const KATA_MANIFESTO: Array<{ teks: string; jenis: JenisKata }> = [
  { teks: "Dibuat", jenis: "biasa" },
  { teks: "untuk", jenis: "biasa" },
  { teks: "yang", jenis: "biasa" },
  { teks: "membaca,", jenis: "sorot" },
  { teks: "bukan", jenis: "biasa" },
  { teks: "menebak.", jenis: "biasa" },
  { teks: "Kami", jenis: "biasa" },
  { teks: "mengganti", jenis: "biasa" },
  { teks: "sortasi", jenis: "biasa" },
  { teks: "kira-kira", jenis: "coret" },
  { teks: "dengan", jenis: "biasa" },
  { teks: "kontur,", jenis: "sorot" },
  { teks: "warna,", jenis: "sorot" },
  { teks: "dan", jenis: "biasa" },
  { teks: "catatan", jenis: "biasa" },
  { teks: "yang", jenis: "biasa" },
  { teks: "bisa", jenis: "biasa" },
  { teks: "diperiksa.", jenis: "sorot" },
  { teks: "Tanpa", jenis: "biasa" },
  { teks: "angka", jenis: "biasa" },
  { teks: "karangan,", jenis: "coret" },
  { teks: "tanpa", jenis: "biasa" },
  { teks: "kotak", jenis: "biasa" },
  { teks: "yang", jenis: "biasa" },
  { teks: "menutupi", jenis: "biasa" },
  { teks: "daun.", jenis: "biasa" },
];

export const KALIMAT_MANIFESTO = KATA_MANIFESTO.map((kata) => kata.teks).join(" ");
export const JUMLAH_KATA_MANIFESTO = KATA_MANIFESTO.length;

export function BagianManifestoKopi() {
  return (
    <section className="seksi-manifesto manifesto-editorial" aria-labelledby="judul-manifesto-kopi">
      <div className="wadah-konten manifesto-pin">
        <p className="pil-bagian pil-tengah">Untuk siapa layar ini</p>
        <h2 id="judul-manifesto-kopi" aria-label={KALIMAT_MANIFESTO}>
          {KATA_MANIFESTO.map((kata, indeks) => (
            <React.Fragment key={`${kata.teks}-${indeks}`}>
              <span
                className={`manifesto-kata${kata.jenis === "biasa" ? "" : ` manifesto-kata--${kata.jenis}`}`}
                aria-hidden="true"
              >
                {kata.teks}
              </span>{" "}
            </React.Fragment>
          ))}
        </h2>
      </div>
    </section>
  );
}
