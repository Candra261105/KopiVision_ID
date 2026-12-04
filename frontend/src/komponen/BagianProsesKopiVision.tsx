import { aset } from "../aset";
import React from "react";

const LANGKAH_PROSES = [
  {
    nomor: "01",
    judul: "Unggah foto",
    gambar: aset("/media/story/step-1.jpg"),
    alt: "Petani memetik ceri kopi di kebun",
    teks: "Pilih foto ranting kopi yang ingin diperiksa. Foto lapangan tetap menjadi acuan utama.",
  },
  {
    nomor: "02",
    judul: "Perbaiki citra",
    gambar: aset("/media/story/step-2.jpg"),
    alt: "Ceri kopi di ranting sebelum diolah",
    teks: "Denoise dan koreksi cahaya menyiapkan citra agar warna serta bentuk lebih terbaca.",
  },
  {
    nomor: "03",
    judul: "Pisahkan buah",
    gambar: aset("/media/story/step-3.jpg"),
    alt: "Biji kopi kering siap digiling",
    teks: "Model segmentasi mengikuti kontur setiap buah, bukan kotak persegi di sekelilingnya.",
  },
  {
    nomor: "04",
    judul: "Baca kematangan",
    gambar: aset("/media/story/step-4.jpg"),
    alt: "Mesin pengupas biji kopi",
    teks: "RGB, HSV, dan CIELAB disusun menjadi satu laporan yang bisa Anda telusuri per buah.",
  },
] as const;

export function BagianProsesKopiVision({ saatPindah }: { saatPindah?: () => void }) {
  return (
    <section id="proses" className="seksi-proses" aria-labelledby="judul-proses-kopivision">
      <div className="wadah-konten proses-kepala">
        <p className="pil-bagian">Alur kerja lapangan</p>
        <div className="proses-judul-baris">
          <h2 id="judul-proses-kopivision">
            Dari foto <em className="tulisan-script">ke laporan.</em>
          </h2>
          <button type="button" className="tombol-garis-kopivision tombol-proses" onClick={saatPindah}>
            Buka studio <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div className="wadah-konten proses-viewport">
        <div className="proses-editorial-track">
          {LANGKAH_PROSES.map((langkah) => (
            <article key={langkah.nomor} className="kartu-proses-kopivision">
              <div className="proses-foto">
                <img src={langkah.gambar} alt={langkah.alt} loading="lazy" decoding="async" />
                <span className="proses-nomor" aria-hidden="true">
                  {langkah.nomor}
                </span>
              </div>
              <div className="proses-isi">
                <span className="proses-tag">Langkah {langkah.nomor}</span>
                <h3>{langkah.judul}</h3>
                <p>{langkah.teks}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
