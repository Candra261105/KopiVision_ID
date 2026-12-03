import React from "react";

const LANGKAH_PROSES = [
  {
    nomor: "01",
    judul: "Unggah foto",
    gambar: "/media/story/step-1.jpg",
    teks: "Pilih foto ranting kopi yang ingin diperiksa. Foto lapangan tetap menjadi acuan utama.",
  },
  {
    nomor: "02",
    judul: "Perbaiki citra",
    gambar: "/media/story/step-2.jpg",
    teks: "Denoise dan koreksi cahaya menyiapkan citra agar warna serta bentuk lebih terbaca.",
  },
  {
    nomor: "03",
    judul: "Pisahkan buah",
    gambar: "/media/story/step-3.jpg",
    teks: "Model segmentasi mengikuti kontur setiap buah, bukan kotak persegi di sekelilingnya.",
  },
  {
    nomor: "04",
    judul: "Baca kematangan",
    gambar: "/media/story/step-4.jpg",
    teks: "RGB, HSV, dan CIELAB disusun menjadi satu laporan yang bisa Anda telusuri per buah.",
  },
] as const;

export function BagianProsesKopiVision() {
  return (
    <section id="proses" className="bagian-proses-kopivision" aria-labelledby="judul-proses-kopivision">
      <div className="wadah-konten proses-kepala">
        <p className="label-bagian-kopivision">03 / DARI FOTO KE HASIL</p>
        <div className="proses-judul-baris">
          <h2 id="judul-proses-kopivision">
            Setiap warna
            <br />
            punya cerita.
          </h2>
          <p>
            Empat langkah yang sama setiap kali Anda memeriksa buah. Tidak ada nilai yang
            disembunyikan di balik layar.
          </p>
        </div>
      </div>

      <div className="proses-editorial-viewport">
        <div className="proses-editorial-track">
          {LANGKAH_PROSES.map((langkah) => (
            <article key={langkah.nomor} className="kartu-proses-kopivision">
              <div className="proses-foto">
                <img src={langkah.gambar} alt={langkah.judul} loading="lazy" />
                <span className="proses-nomor" aria-hidden="true">
                  {langkah.nomor}
                </span>
              </div>
              <div className="proses-isi">
                <span className="proses-tag">LANGKAH {langkah.nomor}</span>
                <h3>{langkah.judul}</h3>
                <p>{langkah.teks}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="wadah-konten proses-kaki" aria-hidden="true">
        <span>GESER UNTUK MELIHAT PROSES</span>
        <span>04 LANGKAH</span>
      </div>
    </section>
  );
}
