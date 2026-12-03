import React from "react";

const LANGKAH_PROSES = [
  { nomor: "01", judul: "Unggah foto", gambar: "/media/story/step-1.jpg", teks: "Pilih foto ranting kopi yang ingin diperiksa." },
  { nomor: "02", judul: "Perbaiki citra", gambar: "/media/story/step-2.jpg", teks: "Citra disiapkan agar warna dan bentuk lebih terbaca." },
  { nomor: "03", judul: "Pisahkan buah", gambar: "/media/story/step-3.jpg", teks: "Model segmentasi mengikuti kontur setiap buah kopi." },
  { nomor: "04", judul: "Baca kematangan", gambar: "/media/story/step-4.jpg", teks: "RGB, HSV, dan CIELAB membantu menyusun hasil akhir." },
] as const;

export function BagianProsesKopiVision() {
  return (
    <section id="proses" className="bagian-proses-kopivision" aria-labelledby="judul-proses-kopivision">
      <div className="wadah-konten">
        <div className="kepala-proses-kopivision">
          <p className="label-bagian-kopivision">DARI FOTO KE HASIL</p>
          <h2 id="judul-proses-kopivision">Setiap warna punya cerita.</h2>
        </div>
        <div className="proses-editorial-viewport">
          <div className="proses-editorial-track">
          {LANGKAH_PROSES.map((langkah) => (
            <article key={langkah.nomor} className="kartu-proses-kopivision">
              <img src={langkah.gambar} alt={langkah.judul} loading="lazy" />
              <div>
                <span>{langkah.nomor}</span>
                <h3>{langkah.judul}</h3>
                <p>{langkah.teks}</p>
              </div>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
