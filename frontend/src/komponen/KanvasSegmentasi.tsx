import React from "react";
import { WARNA_KELAS, ambilLabelSingkat } from "../api";
import { bentukTitikSvg, hitungTitikTengah } from "../lib/bantuDeteksi";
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
  const ukuran = daftarObjek[0]?.ukuran_citra ?? { width: 640, height: 640 };

  return (
    <div className="pembungkus-kanvas-svg">
      <img
        src={gambarSrc}
        alt="Hasil segmentasi buah kopi"
        className="gambar-kanvas"
      />

      {daftarObjek.length > 0 ? (
        <svg
          className="lapisan-poligon-svg"
          viewBox={`0 0 ${ukuran.width} ${ukuran.height}`}
          preserveAspectRatio="none"
          role="img"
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
                aria-label={`Buah #${objek.id}, ${labelSingkat}, kepercayaan ${objek.confidence_pct}%`}
                onClick={() => saatPilihObjek(objek.id)}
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
                  fill={warna}
                  fillOpacity={terpilih ? 0.52 : 0.36}
                  stroke={terpilih ? "#FFFFFF" : warna}
                  strokeWidth={terpilih ? 3.5 : 2}
                />
                <circle
                  cx={pusat.x}
                  cy={pusat.y}
                  r={terpilih ? 13 : 11}
                  fill={terpilih ? "#1B5E27" : "rgba(18, 28, 18, 0.85)"}
                  stroke="#FFFFFF"
                  strokeWidth={1.6}
                />
                <text
                  x={pusat.x}
                  y={pusat.y + 4}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontWeight="800"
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
