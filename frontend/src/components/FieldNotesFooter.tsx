import type { ModelInfo } from "../types";

type FieldNotesFooterProps = {
  modelInfo: ModelInfo | null;
};

export function FieldNotesFooter({ modelInfo }: FieldNotesFooterProps) {
  return (
    <footer className="site-footer" id="catatan">
      <div
        className="tear-divider"
        style={{ background: "var(--charcoal-deep)" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path
            fill="#080808"
            d="M0,22 C150,42 320,8 480,28 C640,46 800,10 960,26 C1120,44 1280,12 1440,28 L1440,54 L0,54 Z"
          />
        </svg>
      </div>

      <div className="site-footer__inner">
        <div className="site-footer__head">
          <span className="apoc-lbl">05 / SPESIFIKASI &amp; BATASAN LAPANGAN</span>
          <h2>TRANSPARANSI MODEL SEBELUM DIBAWA KE KEBUN.</h2>
        </div>

        <div className="spec-grid">
          <div className="spec-card">
            <span>ARSITEKTUR</span>
            <strong>YOLOv8s (CherryPicker)</strong>
            <p>
              Bobot {modelInfo?.name ?? "cherrypicker_coffee.pt"} ukuran 21,47 MB dengan resolusi input 640px.
            </p>
          </div>
          <div className="spec-card">
            <span>PERFORMA UJI</span>
            <strong>91,2% mAP@0.5</strong>
            <p>
              Dilatih pada 11.000+ citra berlabel dari 14 dataset buah kopi dengan 5 kelas kematangan.
            </p>
          </div>
          <div className="spec-card">
            <span>CAKUPAN &amp; BATAS</span>
            <strong>Khusus Buah di Ranting</strong>
            <p>
              {modelInfo?.limitation ??
                "Hanya mendeteksi 5 fase buah ceri kopi; tidak digunakan untuk menilai green bean, tingkat sangrai, atau penyakit daun."}
            </p>
          </div>
          <div className="spec-card">
            <span>TIPS PENGAMBILAN FOTO</span>
            <strong>Cahaya Merata &amp; 30–60 cm</strong>
            <p>
              Hindari silau matahari langsung dan pastikan dompolan ceri tidak tertutup daun atau buram gerak.
            </p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>CHERRYPICKER · ROASTER LAB</span>
          <span>FastAPI + Ultralytics YOLOv8s · Inferensi Lokal</span>
        </div>
      </div>
    </footer>
  );
}
