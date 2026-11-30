import type { ModelInfo } from "../types";

type NavbarProps = {
  modelInfo: ModelInfo | null;
  backendError: string | null;
};

export function Navbar({ modelInfo, backendError }: NavbarProps) {
  const statusLabel = backendError
    ? "Server Offline"
    : modelInfo?.model_available
      ? "YOLOv8s Aktif"
      : "Memuat Model";

  const dotClass = backendError
    ? "top-ticker__dot top-ticker__dot--error"
    : modelInfo?.model_available
      ? "top-ticker__dot top-ticker__dot--ready"
      : "top-ticker__dot";

  const modelTitle = modelInfo?.name
    ? modelInfo.name.replace(/\.pt$/i, "").toUpperCase()
    : "CHERRYPICKER YOLOV8S";

  return (
    <header className="site-header">
      <div className="top-ticker" title={modelInfo?.limitation ?? backendError ?? undefined}>
        <span className={dotClass} aria-hidden="true" />
        <span>
          {modelTitle} · 5 FASE CERI KOPI · mAP@0.5 91,2% · {statusLabel}
        </span>
      </div>

      <nav className="lab-nav" aria-label="Navigasi utama">
        <a className="lab-nav__brand" href="#hero">
          <img
            className="lab-nav__logo-img"
            src="/media/beans/bean-3.webp"
            alt=""
            aria-hidden="true"
          />
          <span>CHERRYPICKER · LAB</span>
        </a>

        <div className="lab-nav__links">
          <a href="#manifesto">Prinsip</a>
          <a href="#spektrum">5 Fase Ceri</a>
          <a href="#alur">Alur Kebun</a>
          <a href="#catatan">Spesifikasi</a>
        </div>

        <a className="apoc-btn apoc-btn--orange apoc-btn--sm" href="#studio">
          Uji Foto
        </a>
      </nav>
    </header>
  );
}
