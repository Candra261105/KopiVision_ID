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

  const statusTone = backendError
    ? "status-dot status-dot--error"
    : modelInfo?.model_available
      ? "status-dot status-dot--ready"
      : "status-dot status-dot--pending";

  return (
    <header className="lab-nav">
      <a className="lab-nav__brand" href="#hero">
        <span className="lab-nav__mark" aria-hidden="true" />
        <span>CHERRYPICKER · LAB</span>
      </a>

      <nav className="lab-nav__links" aria-label="Navigasi halaman">
        <a href="#hero">01 / Lab</a>
        <a href="#spektrum">02 / Spektrum</a>
        <a href="#studio">03 / Studio</a>
        <a href="#catatan">04 / Spesifikasi</a>
      </nav>

      <div className="lab-nav__status" title={modelInfo?.limitation ?? backendError ?? undefined}>
        <span className={statusTone} aria-hidden="true" />
        <span>{statusLabel}</span>
      </div>
    </header>
  );
}
