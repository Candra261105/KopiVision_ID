import type { CSSProperties } from "react";
import { hitungGeserParalaks } from "../lib/gerakScroll";

type PropsBagianHero = {
  scrollY: number;
  reducedMotion: boolean;
  namaModel?: string;
};

type BijiMelayang = {
  src: string;
  left: string;
  top: string;
  width: string;
  rotate: string;
  varian: "sapuan" | "goyang";
  delay: string;
  kedalaman: number;
};

const BIJI_MELAYANG: readonly BijiMelayang[] = [
  {
    src: "/media/beans/bean-1.webp",
    left: "1.5%",
    top: "3%",
    width: "54px",
    rotate: "-18deg",
    varian: "goyang",
    delay: "0s",
    kedalaman: 0.14,
  },
  {
    src: "/media/beans/bean-3.webp",
    left: "45%",
    top: "4%",
    width: "54px",
    rotate: "12deg",
    varian: "sapuan",
    delay: "-2.4s",
    kedalaman: 0.22,
  },
  {
    src: "/media/beans/bean-4.webp",
    left: "46%",
    top: "83%",
    width: "50px",
    rotate: "-10deg",
    varian: "goyang",
    delay: "-1.1s",
    kedalaman: 0.18,
  },
  {
    src: "/media/beans/bean-5.webp",
    left: "2%",
    top: "88%",
    width: "48px",
    rotate: "22deg",
    varian: "sapuan",
    delay: "-5.2s",
    kedalaman: 0.12,
  },
  {
    src: "/media/beans/bean-2.webp",
    left: "93%",
    top: "12%",
    width: "56px",
    rotate: "26deg",
    varian: "goyang",
    delay: "-0.7s",
    kedalaman: 0.25,
  },
  {
    src: "/media/beans/bean-6.webp",
    left: "91%",
    top: "82%",
    width: "52px",
    rotate: "-28deg",
    varian: "sapuan",
    delay: "-3.6s",
    kedalaman: 0.16,
  },
];

type FotoHero = {
  src: string;
  alt: string;
  keterangan: string;
};

const FOTO_LAJUR_NAIK: readonly FotoHero[] = [
  {
    src: "/media/hero/hero-2.jpg",
    alt: "Ceri kopi merah matang siap petik di ranting",
    keterangan: "Matang · Petik Sekarang",
  },
  {
    src: "/media/hero/hero-3.jpg",
    alt: "Ceri kopi kuning setengah matang pada ranting",
    keterangan: "Setengah Matang · Transisi",
  },
  {
    src: "/media/hero/hero-1.jpg",
    alt: "Dompolan buah kopi segar di kebun dataran tinggi",
    keterangan: "Dompolan Lapangan",
  },
  {
    src: "/media/hero/hero-4.jpg",
    alt: "Biji kopi sangrai hasil seleksi buah matang",
    keterangan: "Hasil Sangrai Bersih",
  },
];

const FOTO_LAJUR_TURUN: readonly FotoHero[] = [
  {
    src: "/media/hero/hero-5.jpg",
    alt: "Campuran ceri merah dan hijau pada satu cabang kopi",
    keterangan: "Campuran Cabang",
  },
  {
    src: "/media/hero/hero-6.jpg",
    alt: "Hasil panen ceri kopi pilihan dalam keranjang kebun",
    keterangan: "Sortasi Panen",
  },
  {
    src: "/media/hero/hero-7.jpg",
    alt: "Ceri kopi hijau mentah di ranting pohon kopi",
    keterangan: "Mentah · Tunda 14 Hari",
  },
  {
    src: "/media/hero/hero-8.jpg",
    alt: "Pendinginan biji kopi matang pasca roasting",
    keterangan: "Mutu Konsisten",
  },
];

export function BagianHero({ scrollY, reducedMotion, namaModel }: PropsBagianHero) {
  const geserTeks = hitungGeserParalaks(scrollY, -0.06, reducedMotion);
  const labelModel = namaModel ? namaModel.replace(/\.pt$/i, "").toUpperCase() : "KOPIVISION YOLOV8S";

  return (
    <section className="hero" id="hero">
      <div className="lapisan-biji" aria-hidden="true">
        {BIJI_MELAYANG.map((biji) => {
          const geserY = hitungGeserParalaks(scrollY, biji.kedalaman, reducedMotion);
          const gaya = {
            left: biji.left,
            top: biji.top,
            "--bw": biji.width,
            "--br": biji.rotate,
            transform: `translate3d(0, ${geserY}px, 0)`,
          } as CSSProperties;

          return (
            <div key={biji.src + biji.left} className="biji-melayang" style={gaya}>
              <img
                src={biji.src}
                alt=""
                className={
                  biji.varian === "sapuan" ? "biji-melayang--sapuan" : "biji-melayang--goyang"
                }
                style={{ animationDelay: biji.delay }}
              />
            </div>
          );
        })}
      </div>

      <div className="hero__kisi">
        <div
          className="hero__teks"
          style={{ transform: `translate3d(0, ${geserTeks}px, 0)` }}
        >
          <span className="label-bagian">
            LAB PANEN KOPI · {labelModel}
          </span>

          <h1 className="hero__judul">
            <span className="hero__baris">
              <span className="hero__kata hero__kata--d1">BACA KEMATANGAN</span>
            </span>
            <span className="hero__baris">
              <span className="hero__kata hero__kata--d2 hero__sorot">CERI KOPI</span>
            </span>
            <span className="hero__baris">
              <span className="hero__kata hero__kata--d3">LANGSUNG DI RANTING.</span>
            </span>
          </h1>

          <p className="hero__subjudul">
            Deteksi otomatis 5 fase kematangan buah kopi—mentah, mengkal, merah matang,
            terlalu matang, dan berpenyakit—untuk menjaga kualitas seduhan sejak petikan pertama.
          </p>

          <div className="hero__aksi">
            <a className="tombol tombol--oranye" href="#studio">
              Mulai Inspeksi Foto
            </a>
            <a className="tombol tombol--krem" href="#spektrum">
              Lihat 5 Fase Ceri
            </a>
          </div>

          <div className="hero__statistik">
            <div>
              <span>MODEL DETEKSI</span>
              <strong>5 KELAS CERI</strong>
            </div>
            <div>
              <span>AKURASI UJI</span>
              <strong>91,2% mAP@0.5</strong>
            </div>
            <div>
              <span>MODE VISUAL</span>
              <strong>SEMUA &amp; MODE PANEN</strong>
            </div>
          </div>
        </div>

        <div className="hero__galeri" aria-label="Galeri fotografi ceri dan biji kopi">
          <div className="hero__lajur hero__lajur--naik">
            {[...FOTO_LAJUR_NAIK, ...FOTO_LAJUR_NAIK].map((item, idx) => (
              <figure key={`up-${idx}-${item.src}`} className="hero__kartu-foto">
                <img src={item.src} alt={idx < FOTO_LAJUR_NAIK.length ? item.alt : ""} loading="eager" />
                <figcaption className="hero__keterangan-foto">{item.keterangan}</figcaption>
              </figure>
            ))}
          </div>

          <div className="hero__lajur hero__lajur--turun">
            {[...FOTO_LAJUR_TURUN, ...FOTO_LAJUR_TURUN].map((item, idx) => (
              <figure key={`dn-${idx}-${item.src}`} className="hero__kartu-foto">
                <img src={item.src} alt={idx < FOTO_LAJUR_TURUN.length ? item.alt : ""} loading="eager" />
                <figcaption className="hero__keterangan-foto">{item.keterangan}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
