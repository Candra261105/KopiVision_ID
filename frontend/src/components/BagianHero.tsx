import type { CSSProperties } from "react";
import { computeParallaxOffset } from "../lib/parallax";

type HeroParallaxProps = {
  scrollY: number;
  reducedMotion: boolean;
  modelName?: string;
};

type FloatingBeanSpec = {
  src: string;
  left: string;
  top: string;
  width: string;
  rotate: string;
  variant: "sweep" | "wiggle";
  delay: string;
  depth: number;
};

const FLOATING_BEANS: readonly FloatingBeanSpec[] = [
  {
    src: "/media/beans/bean-1.webp",
    left: "1.5%",
    top: "3%",
    width: "54px",
    rotate: "-18deg",
    variant: "wiggle",
    delay: "0s",
    depth: 0.14,
  },
  {
    src: "/media/beans/bean-3.webp",
    left: "45%",
    top: "4%",
    width: "54px",
    rotate: "12deg",
    variant: "sweep",
    delay: "-2.4s",
    depth: 0.22,
  },
  {
    src: "/media/beans/bean-4.webp",
    left: "46%",
    top: "83%",
    width: "50px",
    rotate: "-10deg",
    variant: "wiggle",
    delay: "-1.1s",
    depth: 0.18,
  },
  {
    src: "/media/beans/bean-5.webp",
    left: "2%",
    top: "88%",
    width: "48px",
    rotate: "22deg",
    variant: "sweep",
    delay: "-5.2s",
    depth: 0.12,
  },
  {
    src: "/media/beans/bean-2.webp",
    left: "93%",
    top: "12%",
    width: "56px",
    rotate: "26deg",
    variant: "wiggle",
    delay: "-0.7s",
    depth: 0.25,
  },
  {
    src: "/media/beans/bean-6.webp",
    left: "91%",
    top: "82%",
    width: "52px",
    rotate: "-28deg",
    variant: "sweep",
    delay: "-3.6s",
    depth: 0.16,
  },
];

type HeroPhotoItem = {
  src: string;
  alt: string;
  caption: string;
};

const COL_UP_PHOTOS: readonly HeroPhotoItem[] = [
  {
    src: "/media/hero/hero-2.jpg",
    alt: "Ceri kopi merah matang siap petik di ranting",
    caption: "Ripe · Petik Sekarang",
  },
  {
    src: "/media/hero/hero-3.jpg",
    alt: "Ceri kopi kuning setengah matang pada ranting",
    caption: "Semi-Ripe · Transisi",
  },
  {
    src: "/media/hero/hero-1.jpg",
    alt: "Dompolan buah kopi segar di kebun dataran tinggi",
    caption: "Dompolan Lapangan",
  },
  {
    src: "/media/hero/hero-4.jpg",
    alt: "Biji kopi sangrai hasil seleksi buah matang",
    caption: "Hasil Sangrai Bersih",
  },
];

const COL_DOWN_PHOTOS: readonly HeroPhotoItem[] = [
  {
    src: "/media/hero/hero-5.jpg",
    alt: "Campuran ceri merah dan hijau pada satu cabang kopi",
    caption: "Campuran Cabang",
  },
  {
    src: "/media/hero/hero-6.jpg",
    alt: "Hasil panen ceri kopi pilihan dalam keranjang kebun",
    caption: "Sortasi Panen",
  },
  {
    src: "/media/hero/hero-7.jpg",
    alt: "Ceri kopi hijau mentah di ranting pohon kopi",
    caption: "Unripe · Tunda 14 Hari",
  },
  {
    src: "/media/hero/hero-8.jpg",
    alt: "Pendinginan biji kopi matang pasca roasting",
    caption: "Mutu Konsisten",
  },
];

export function HeroParallax({ scrollY, reducedMotion, modelName }: HeroParallaxProps) {
  const copyShift = computeParallaxOffset(scrollY, -0.06, reducedMotion);
  const labelModel = modelName ? modelName.replace(/\.pt$/i, "").toUpperCase() : "CHERRYPICKER YOLOV8S";

  return (
    <section className="hero2" id="hero">
      <div className="bf-layer" aria-hidden="true">
        {FLOATING_BEANS.map((bean) => {
          const yOffset = computeParallaxOffset(scrollY, bean.depth, reducedMotion);
          const itemStyle = {
            left: bean.left,
            top: bean.top,
            "--bw": bean.width,
            "--br": bean.rotate,
            transform: `translate3d(0, ${yOffset}px, 0)`,
          } as CSSProperties;

          return (
            <div key={bean.src + bean.left} className="bf-item" style={itemStyle}>
              <img
                src={bean.src}
                alt=""
                className={bean.variant === "sweep" ? "bf-item--sweep" : "bf-item--wiggle"}
                style={{ animationDelay: bean.delay }}
              />
            </div>
          );
        })}
      </div>

      <div className="hero2__grid">
        <div
          className="hero2__copy"
          style={{ transform: `translate3d(0, ${copyShift}px, 0)` }}
        >
          <span className="apoc-lbl">
            LAB PANEN KOPI · {labelModel}
          </span>

          <h1 className="hero2__title">
            <span className="hero2__line">
              <span className="hero2__word hero2__word--d1">BACA KEMATANGAN</span>
            </span>
            <span className="hero2__line">
              <span className="hero2__word hero2__word--d2 hero2__accent">CERI KOPI</span>
            </span>
            <span className="hero2__line">
              <span className="hero2__word hero2__word--d3">LANGSUNG DI RANTING.</span>
            </span>
          </h1>

          <p className="hero2__sub">
            Deteksi otomatis 5 fase kematangan buah kopi—mentah, mengkal, merah matang,
            terlalu matang, dan berpenyakit—untuk menjaga kualitas seduhan sejak petikan pertama.
          </p>

          <div className="hero2__actions">
            <a className="apoc-btn apoc-btn--orange" href="#studio">
              Mulai Inspeksi Foto
            </a>
            <a className="apoc-btn apoc-btn--cream" href="#spektrum">
              Lihat 5 Fase Ceri
            </a>
          </div>

          <div className="hero2__stats">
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
              <strong>SEMUA &amp; ACTION VIEW</strong>
            </div>
          </div>
        </div>

        <div className="hero2__marquee-wrap" aria-label="Galeri fotografi ceri dan biji kopi">
          <div className="hero2__col hero2__col--up">
            {[...COL_UP_PHOTOS, ...COL_UP_PHOTOS].map((item, idx) => (
              <figure key={`up-${idx}-${item.src}`} className="hero2__photo-card">
                <img src={item.src} alt={idx < COL_UP_PHOTOS.length ? item.alt : ""} loading="eager" />
                <figcaption className="hero2__photo-cap">{item.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="hero2__col hero2__col--down">
            {[...COL_DOWN_PHOTOS, ...COL_DOWN_PHOTOS].map((item, idx) => (
              <figure key={`dn-${idx}-${item.src}`} className="hero2__photo-card">
                <img src={item.src} alt={idx < COL_DOWN_PHOTOS.length ? item.alt : ""} loading="eager" />
                <figcaption className="hero2__photo-cap">{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
