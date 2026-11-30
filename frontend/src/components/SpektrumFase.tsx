import { useEffect, useMemo, useRef, useState } from "react";
import { FASE_CERI } from "../lib/faseCeri";
import {
  hitungJalurHorizontal,
  hitungMiringKartu,
  hitungProgresBagian,
} from "../lib/gerakScroll";

type PropsSpektrumFase = {
  reducedMotion: boolean;
};

type KartuFaseItem = {
  id: string;
  index: string;
  labelId: string;
  labelKode: string;
  labelAksi: string;
  warna: string;
  urlGambar: string;
  altGambar: string;
  deskripsi: string;
  catatanPanen: string;
};

const KARTU_MODE_PANEN: KartuFaseItem = {
  id: "mode_panen",
  index: "06",
  labelId: "Filter Mode Panen",
  labelKode: "MODE PANEN",
  labelAksi: "Fokus Petik & Sanitasi",
  warna: "#22C55E",
  urlGambar: "/media/phases/action-view.jpg",
  altGambar: "Dompolan ceri kopi merah siap petik di antara cabang pohon",
  deskripsi:
    "Mode kerja lapangan yang menyembunyikan buah mentah dan mengkal agar pemetik langsung melihat ceri siap petik dan buah cacat yang harus dibuang.",
  catatanPanen: "Aktifkan di Studio Inspeksi untuk menyaring kotak deteksi secara cepat.",
};

export function SpektrumFase({ reducedMotion }: PropsSpektrumFase) {
  const bagianRef = useRef<HTMLElement | null>(null);
  const jalurRef = useRef<HTMLDivElement | null>(null);
  const [indeksAktif, setIndeksAktif] = useState(2);
  const [progresScroll, setProgresScroll] = useState(0);
  const [geserX, setGeserX] = useState(0);
  const [tinggiBagianPx, setTinggiBagianPx] = useState<number | null>(null);

  const kartu = useMemo<readonly KartuFaseItem[]>(
    () => [...FASE_CERI, KARTU_MODE_PANEN],
    [],
  );

  useEffect(() => {
    if (reducedMotion) {
      setProgresScroll(0);
      setGeserX(0);
      setTinggiBagianPx(null);
      return;
    }

    let rafId = 0;

    const ukurDanSinkronkan = () => {
      rafId = 0;
      const bagian = bagianRef.current;
      const jalur = jalurRef.current;
      if (!bagian || !jalur) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Pada layar kecil, biarkan jalur gulir horizontal menjadi geser sentuh normal
      if (vw <= 768) {
        setTinggiBagianPx(null);
        setGeserX(0);
        setProgresScroll(0);
        return;
      }

      const lebarJalur = jalur.scrollWidth;
      const geserMaks = Math.max(0, lebarJalur - vw);
      const tinggiTarget = Math.round(vh + geserMaks * 1.08);
      setTinggiBagianPx((prev) => (prev === tinggiTarget ? prev : tinggiTarget));

      const rect = bagian.getBoundingClientRect();
      const progres = hitungProgresBagian(rect.top, tinggiTarget, vh, false);
      const lanjut = hitungJalurHorizontal(progres, lebarJalur, vw, false);
      setProgresScroll(lanjut.progress);
      setGeserX(lanjut.translateX);
    };

    const jadwalkan = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(ukurDanSinkronkan);
    };

    ukurDanSinkronkan();
    window.addEventListener("scroll", jadwalkan, { passive: true });
    window.addEventListener("resize", jadwalkan);

    return () => {
      window.removeEventListener("scroll", jadwalkan);
      window.removeEventListener("resize", jadwalkan);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const kartuSorotan = kartu[indeksAktif] ?? kartu[2];

  return (
    <section
      ref={bagianRef}
      className="spektrum"
      id="spektrum"
      style={
        !reducedMotion && tinggiBagianPx !== null
          ? { height: `${tinggiBagianPx}px` }
          : undefined
      }
    >
      <div
        className="pembatas-sobekan"
        style={{ background: "var(--hitam-arang)" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path
            fill="#E06D2D"
            d="M0,30 C160,8 300,48 460,20 C620,0 740,46 910,24 C1060,6 1220,42 1440,18 L1440,54 L0,54 Z"
          />
        </svg>
      </div>

      <div className="spektrum__tahan">
        <div className="spektrum__kepala">
          <div>
            <span className="label-bagian label-bagian--gelap">
              02 / SPEKTRUM 5 FASE + MODE PANEN
            </span>
            <h2 className="spektrum__judul">LIMA FASE CERI, TIGA AKSI KEBUN.</h2>
          </div>
          <span className="spektrum__petunjuk">
            GULIR ATAU KLIK KARTU · {Math.round(progresScroll * 100)}%
          </span>
        </div>

        <div
          ref={jalurRef}
          className="spektrum__jalur"
          style={
            reducedMotion
              ? undefined
              : { transform: `translate3d(${geserX}px, 0, 0)` }
          }
        >
          {kartu.map((item, index) => {
            const aktif = index === indeksAktif;
            const miring = hitungMiringKartu(index, progresScroll, 1.8, reducedMotion);

            return (
              <button
                key={item.id}
                type="button"
                className={`kartu-fase ${aktif ? "kartu-fase--aktif" : ""}`}
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(0, ${miring.offsetY}px, 0) rotate(${miring.rotateDeg}deg)`,
                      }
                }
                onClick={() => setIndeksAktif(index)}
                onMouseEnter={() => setIndeksAktif(index)}
              >
                <div className="kartu-fase__gambar">
                  <img src={item.urlGambar} alt={item.altGambar} loading="lazy" />
                </div>

                <div className="kartu-fase__isi">
                  <div className="kartu-fase__atas">
                    <span className="kartu-fase__lencana">
                      <i style={{ backgroundColor: item.warna }} aria-hidden="true" />
                      {item.labelAksi}
                    </span>
                    <span className="kartu-fase__nomor">
                      {item.index} / {item.labelKode}
                    </span>
                  </div>

                  <h3 className="kartu-fase__judul">{item.labelId}</h3>
                  <p className="kartu-fase__deskripsi">{item.deskripsi}</p>
                  <span className="kartu-fase__catatan">{item.catatanPanen}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="sorotan-fase">
          <div key={kartuSorotan.id} className="sorotan-fase__kotak">
            <div className="sorotan-fase__info">
              <img
                className="sorotan-fase__foto-kecil"
                src={kartuSorotan.urlGambar}
                alt={kartuSorotan.altGambar}
              />
              <div>
                <strong>
                  {kartuSorotan.index} · {kartuSorotan.labelId} ({kartuSorotan.labelAksi})
                </strong>
                <p>{kartuSorotan.catatanPanen}</p>
              </div>
            </div>

            <a className="tombol tombol--oranye tombol--kecil" href="#studio">
              Uji Kelas Ini di Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
