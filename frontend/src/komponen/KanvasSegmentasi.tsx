import React, { useRef } from "react";
import { WARNA_KELAS, ambilLabelSingkat } from "../api";
import { bentukTitikSvg, cariIdBuahPadaTitik, hitungTitikTengah } from "../lib/bantuDeteksi";
import type { ObjekKopi, RuangWarna } from "../tipe";

interface PropertiKanvasSegmentasi {
  gambarSrc: string;
  daftarObjek: ObjekKopi[];
  ruangWarna: RuangWarna;
  idTerpilih: number | null;
  saatPilihObjek: (id: number) => void;
}

export function KanvasSegmentasi({
  gambarSrc,
  daftarObjek,
  ruangWarna,
  idTerpilih,
  saatPilihObjek,
}: PropertiKanvasSegmentasi) {
  const gambarRef = useRef<HTMLImageElement | null>(null);
  const ukuran = daftarObjek[0]?.ukuran_citra ?? { width: 640, height: 640 };
  const sisiTerkecil = Math.min(ukuran.width, ukuran.height);
  const ukuranNomor = Math.min(96, Math.max(12, sisiTerkecil * 0.028));

  // Koordinat klik -> ruang citra, lalu point-in-polygon. Klik di mana saja di dalam buah.
  function idPadaKursor(event: React.MouseEvent<HTMLElement>): number | null {
    const gambar = gambarRef.current;
    if (!gambar) return null;
    const batas = gambar.getBoundingClientRect();
    if (batas.width === 0 || batas.height === 0) return null;
    const x = ((event.clientX - batas.left) / batas.width) * ukuran.width;
    const y = ((event.clientY - batas.top) / batas.height) * ukuran.height;
    if (x < 0 || y < 0 || x > ukuran.width || y > ukuran.height) return null;
    return cariIdBuahPadaTitik(x, y, daftarObjek);
  }

  return (
    <div
      className="pembungkus-kanvas-svg"
      onMouseDown={(event) => {
        // Cegah fokus browser yang menggambar kotak di sekeliling buah.
        event.preventDefault();
      }}
      onClick={(event) => {
        const id = idPadaKursor(event);
        if (id !== null) saatPilihObjek(id);
      }}
    >
      <img
        ref={gambarRef}
        src={gambarSrc}
        alt="Hasil segmentasi buah kopi"
        className="gambar-kanvas"
        draggable={false}
      />

      {daftarObjek.length > 0 ? (
        <svg
          className="lapisan-poligon-svg"
          viewBox={`0 0 ${ukuran.width} ${ukuran.height}`}
          preserveAspectRatio="none"
          role="group"
          aria-label="Lapisan poligon segmentasi buah kopi"
        >
          {daftarObjek.map((objek) => {
            const hasilRuang = objek.hasil_deteksi[ruangWarna];
            const warna = WARNA_KELAS[hasilRuang.kelas_kode];
            const terpilih = objek.id === idTerpilih;
            const titik = bentukTitikSvg(objek.poligon);
            const pusat = hitungTitikTengah(objek.poligon);
            const labelSingkat = ambilLabelSingkat(hasilRuang.kelas_kode);

            return (
              <g
                key={objek.id}
                role="button"
                tabIndex={0}
                aria-label={`Buah nomor ${objek.id}, ${labelSingkat}`}
                aria-pressed={terpilih}
                data-terpilih={terpilih}
                className="grup-buah-kopi"
                style={{ pointerEvents: "all" }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    saatPilihObjek(objek.id);
                  }
                }}
              >
                <polygon
                  points={titik}
                  className="poligon-kopi"
                  fill="transparent"
                  pointerEvents="all"
                  stroke={terpilih ? "#FFF7E8" : warna}
                  strokeOpacity={terpilih ? 1 : 0.78}
                  strokeWidth={terpilih ? 3.2 : 1.6}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x={pusat.x}
                  y={pusat.y}
                  className="nomor-buah"
                  fontSize={ukuranNomor}
                  textAnchor="middle"
                  dominantBaseline="central"
                  aria-hidden="true"
                  pointerEvents="none"
                >
                  {objek.id}
                </text>
              </g>
            );
          })}
        </svg>
      ) : null}
    </div>
  );
}
