import { aset } from "../aset";
import React from "react";

export type VarianPanelPratinjau = "hero" | "showcase";

interface PropertiPanelPratinjauLaporan {
  varian: VarianPanelPratinjau;
}

export function PanelPratinjauLaporan({ varian }: PropertiPanelPratinjauLaporan) {
  return (
    <aside
      className={`panel-pratinjau-laporan panel-pratinjau-laporan--${varian}${varian === "hero" ? " hero-editorial-panel" : ""}`}
      aria-label="Pratinjau laporan"
    >
      <img
        className="panel-pratinjau-gambar"
        src={aset("/media/hero/hero-8.png")}
        alt="Detail biji kopi untuk pratinjau laporan"
      />
      <div className="panel-pratinjau-kepala">
        <span className="panel-pratinjau-status" aria-hidden="true" />
        <span>Pratinjau laporan</span>
        <span className="panel-pratinjau-kode">KV / 01</span>
      </div>
      <div className="panel-pratinjau-isi">
        <div>
          <span className="panel-pratinjau-label">Objek dibaca</span>
          <strong>Buah kopi</strong>
        </div>
        <div>
          <span className="panel-pratinjau-label">Bentuk</span>
          <strong>Segmentasi bentuk</strong>
        </div>
        <div>
          <span className="panel-pratinjau-label">Catatan warna</span>
          <strong>Fase kematangan</strong>
        </div>
      </div>
      <div className="panel-pratinjau-kaki">
        <span>RGB · HSV · CIELAB</span>
        <span aria-hidden="true">↗</span>
      </div>
    </aside>
  );
}
