import type { ModelInfo } from "../types";

type FieldNotesFooterProps = {
  modelInfo: ModelInfo | null;
};

export function FieldNotesFooter({ modelInfo }: FieldNotesFooterProps) {
  return (
    <footer className="field-footer" id="catatan">
      <div className="section-header">
        <span className="section-kicker">04 / SPESIFIKASI &amp; BATASAN LAPANGAN</span>
        <h2>Transparansi model sebelum dibawa ke kebun.</h2>
      </div>

      <div className="spec-grid">
        <div className="spec-card">
          <span>ARSITEKTUR</span>
          <strong>YOLOv8s (CherryPicker)</strong>
          <p>Bobot {modelInfo?.name ?? "cherrypicker_coffee.pt"} ukuran 21,47 MB dengan resolusi input 640px.</p>
        </div>
        <div className="spec-card">
          <span>PERFORMA UJI</span>
          <strong>91,2% mAP@0.5</strong>
          <p>Dilatih pada 11.000+ citra berlabel dari 14 dataset buah kopi dengan 5 kelas kematangan.</p>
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
          <strong>Cahaya Merata &amp; Jarak 30–60cm</strong>
          <p>Hindari silau matahari langsung dan pastikan dompolan ceri tidak tertutup daun atau buram gerak.</p>
        </div>
      </div>

      <div className="field-footer__bottom">
        <span>CHERRYPICKER · DARK ROASTER LAB</span>
        <span>Berbasis FastAPI + Ultralytics · Lokal CPU Inference</span>
      </div>
    </footer>
  );
}
