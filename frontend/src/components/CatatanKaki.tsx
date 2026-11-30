import type { InfoModel } from "../tipe";

type PropsCatatanKaki = {
  infoModel: InfoModel | null;
};

export function CatatanKaki({ infoModel }: PropsCatatanKaki) {
  return (
    <footer className="kaki-situs" id="catatan">
      <div
        className="pembatas-sobekan"
        style={{ background: "var(--hitam-arang)" }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 54" preserveAspectRatio="none">
          <path
            fill="#080808"
            d="M0,22 C150,42 320,8 480,28 C640,46 800,10 960,26 C1120,44 1280,12 1440,28 L1440,54 L0,54 Z"
          />
        </svg>
      </div>

      <div className="kaki-situs__dalam">
        <div className="kaki-situs__kepala">
          <span className="label-bagian">05 / SPESIFIKASI &amp; BATASAN LAPANGAN</span>
          <h2>TRANSPARANSI MODEL SEBELUM DIBAWA KE KEBUN.</h2>
        </div>

        <div className="kisi-spesifikasi">
          <div className="kartu-spesifikasi">
            <span>ARSITEKTUR</span>
            <strong>YOLOv8s (CherryPicker)</strong>
            <p>
              Bobot {infoModel?.name ?? "cherrypicker_coffee.pt"} ukuran 21,47 MB dengan resolusi input 640px.
            </p>
          </div>
          <div className="kartu-spesifikasi">
            <span>PERFORMA UJI</span>
            <strong>91,2% mAP@0.5</strong>
            <p>
              Dilatih pada 11.000+ citra berlabel dari 14 dataset buah kopi dengan 5 kelas kematangan.
            </p>
          </div>
          <div className="kartu-spesifikasi">
            <span>CAKUPAN &amp; BATAS</span>
            <strong>Khusus Buah di Ranting</strong>
            <p>
              {infoModel?.limitation ??
                "Hanya mendeteksi 5 fase buah ceri kopi; tidak digunakan untuk menilai green bean, tingkat sangrai, atau penyakit daun."}
            </p>
          </div>
          <div className="kartu-spesifikasi">
            <span>TIPS PENGAMBILAN FOTO</span>
            <strong>Cahaya Merata &amp; 30–60 cm</strong>
            <p>
              Hindari silau matahari langsung dan pastikan dompolan ceri tidak tertutup daun atau buram gerak.
            </p>
          </div>
        </div>

        <div className="kaki-situs__bawah">
          <span>KOPIVISION · ID</span>
          <span>FastAPI + Ultralytics YOLOv8s · Inferensi Lokal</span>
        </div>
      </div>
    </footer>
  );
}
