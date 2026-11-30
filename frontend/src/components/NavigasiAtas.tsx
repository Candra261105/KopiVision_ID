import type { InfoModel } from "../tipe";

type PropsNavigasiAtas = {
  infoModel: InfoModel | null;
  galatBackend: string | null;
};

export function NavigasiAtas({ infoModel, galatBackend }: PropsNavigasiAtas) {
  const teksStatus = galatBackend
    ? "Server Offline"
    : infoModel?.model_available
      ? "YOLOv8s Aktif"
      : "Memuat Model";

  const kelasTitik = galatBackend
    ? "titik-status titik-status--galat"
    : infoModel?.model_available
      ? "titik-status titik-status--siap"
      : "titik-status";

  const judulModel = infoModel?.name
    ? infoModel.name.replace(/\.pt$/i, "").toUpperCase()
    : "KOPIVISION YOLOV8S";

  return (
    <header className="kepala-situs">
      <div className="pita-status" title={infoModel?.limitation ?? galatBackend ?? undefined}>
        <span className={kelasTitik} aria-hidden="true" />
        <span>
          {judulModel} · 5 FASE CERI KOPI · mAP@0.5 91,2% · {teksStatus}
        </span>
      </div>

      <nav className="navigasi" aria-label="Navigasi utama">
        <a className="navigasi__merek" href="#hero">
          <img
            className="navigasi__logo"
            src="/media/beans/bean-3.webp"
            alt=""
            aria-hidden="true"
          />
          <span>KOPIVISION · ID</span>
        </a>

        <div className="navigasi__tautan">
          <a href="#prinsip">Prinsip</a>
          <a href="#spektrum">5 Fase Ceri</a>
          <a href="#alur">Alur Kebun</a>
          <a href="#catatan">Spesifikasi</a>
        </div>

        <a className="tombol tombol--oranye tombol--kecil" href="#studio">
          Uji Foto
        </a>
      </nav>
    </header>
  );
}
