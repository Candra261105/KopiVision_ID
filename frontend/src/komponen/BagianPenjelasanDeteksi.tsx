import React from "react";

interface PropertiBagianPenjelasanDeteksi {
  saatPindah: () => void;
}

export function BagianPenjelasanDeteksi({ saatPindah }: PropertiBagianPenjelasanDeteksi) {
  return (
    <section id="penjelasan-deteksi" className="bagian-penjelasan-deteksi" aria-labelledby="judul-penjelasan-deteksi">
      <div className="wadah-konten kisi-penjelasan-deteksi">
        <div className="isi-penjelasan-deteksi">
          <p className="label-bagian-kopivision">CARA KERJA</p>
          <h2 id="judul-penjelasan-deteksi">Pilih buah. Jalankan scan. Baca hasilnya.</h2>
          <p>
            Unggah foto buah kopi dari kebun atau ambil gambar langsung dari kamera. Sistem akan
            mengikuti bentuk setiap buah, membaca warnanya, lalu menyusun fase kematangan yang perlu
            Anda periksa.
          </p>
          <button type="button" className="tombol-utama-kopivision" onClick={saatPindah}>
            Buka Halaman Deteksi
          </button>
        </div>
        <div className="visual-penjelasan-deteksi">
          <img src="/media/samples/sample-mixed.jpg" alt="Buah kopi dengan beberapa fase kematangan" loading="lazy" />
          <div className="panel-hasil-ilustrasi">
            <p>Yang akan terbaca</p>
            <strong>Buah kopi</strong>
            <span>Segmentasi per bentuk dan confidence model</span>
            <strong>Fase kematangan</strong>
            <span>Mentah, setengah matang, matang, lewat matang, atau kering</span>
            <strong>Catatan foto</strong>
            <span>Kecerahan, kontras, ketajaman, dan ruang warna</span>
          </div>
        </div>
      </div>
    </section>
  );
}
