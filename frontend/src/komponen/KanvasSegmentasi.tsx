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
  const sisiTerkecil = Math.min(ukuran.width, ukuran.height);
  const ukuranNomor = Math.min(96, Math.max(12, sisiTerkecil * 0.028));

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
                data-terpilih={terpilih}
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
                  fill="transparent"
                  stroke={terpilih ? "#FFF7E8" : warna}
                  strokeOpacity={terpilih ? 1 : 0.78}
                  strokeWidth={terpilih ? 3.2 : 1.6}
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
