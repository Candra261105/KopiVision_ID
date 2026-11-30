type LangkahAlur = {
  langkah: string;
  judul: string;
  deskripsi: string;
  urlGambar: string;
  altGambar: string;
};

const LANGKAH_ALUR: readonly LangkahAlur[] = [
  {
    langkah: "01 / PEMOTRETAN",
    judul: "Bidik Dompolan Jelas",
    deskripsi:
      "Ambil foto cabang kopi dari jarak 20–40 cm dengan cahaya merata agar warna kulit ceri terbaca tanpa bayangan pekat.",
    urlGambar: "/media/story/step-1.jpg",
    altGambar: "Petani kopi memeriksa dompolan ceri di kebun",
  },
  {
    langkah: "02 / DETEKSI YOLOV8S",
    judul: "Pindai Lima Fase Ceri",
    deskripsi:
      "Model CherryPicker YOLOv8s menandai ceri mentah, mengkal, matang, lewat matang, dan berpenyakit pada resolusi 640px.",
    urlGambar: "/media/story/step-2.jpg",
    altGambar: "Buah ceri kopi di cabang pohon siap dianalisis",
  },
  {
    langkah: "03 / MODE PANEN",
    judul: "Sortir Cepat di Ranting",
    deskripsi:
      "Aktifkan Mode Panen untuk menyembunyikan buah mentah sehingga hanya target petik dan buah cacat yang disorot.",
    urlGambar: "/media/story/step-3.jpg",
    altGambar: "Keranjang hasil panen ceri kopi pilihan yang sudah disortir",
  },
  {
    langkah: "04 / BATAS JUJUR",
    judul: "Khusus Buah di Ranting",
    deskripsi:
      "Dilatih pada 11.000+ citra cabang kopi; bukan untuk menilai biji hijau kering, gabah, atau hasil sangrai di drum.",
    urlGambar: "/media/story/step-4.jpg",
    altGambar: "Mesin roaster biji kopi di ruang sangrai",
  },
];

export function AlurKebun() {
  return (
    <section className="alur-kebun" id="alur">
      <div className="alur-kebun__dalam">
        <div className="alur-kebun__kepala">
          <div>
            <span className="label-bagian">03 / ALUR KERJA LAPANGAN</span>
            <h2>DARI RANTING KEBUN KE KEPUTUSAN PETIK.</h2>
          </div>
          <a className="tombol tombol--krem tombol--kecil" href="#studio">
            Buka Studio Inspeksi
          </a>
        </div>

        <div className="alur-kebun__kisi">
          {LANGKAH_ALUR.map((item) => (
            <article key={item.langkah} className="kartu-alur">
              <div className="kartu-alur__gambar">
                <img src={item.urlGambar} alt={item.altGambar} loading="lazy" />
              </div>
              <div className="kartu-alur__isi">
                <span className="kartu-alur__langkah">{item.langkah}</span>
                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
