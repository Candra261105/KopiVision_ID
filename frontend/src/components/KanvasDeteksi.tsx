import { ambilInfoFase, type ModeTampilan } from "../lib/faseCeri";
import { kePersenKotak } from "../lib/kotakDeteksi";
import type { HasilDeteksi } from "../tipe";

type PropsKanvasDeteksi = {
  urlGambar: string | null;
  deteksi: HasilDeteksi[];
  modeTampilan: ModeTampilan;
  idDipilih: number | null;
  saatPilihDeteksi: (id: number) => void;
};

export function KanvasDeteksi({
  urlGambar,
  deteksi,
  modeTampilan,
  idDipilih,
  saatPilihDeteksi,
}: PropsKanvasDeteksi) {
  if (!urlGambar) {
    return (
      <div className="kanvas-kosong">
        <img src="/media/beans/bean-3.webp" alt="" aria-hidden="true" />
        <p>Belum ada foto di kanvas inspeksi.</p>
        <small>Pilih salah satu foto contoh di atas, unggah foto ranting kopi, atau gunakan kamera.</small>
      </div>
    );
  }

  return (
    <div className="kanvas-deteksi">
      <div className="kanvas-deteksi__panggung">
        <img src={urlGambar} alt="Hasil inspeksi ceri kopi" />

        <div className="kanvas-deteksi__lapisan">
          {deteksi.map((item) => {
            const kotak = kePersenKotak(item.box);
            const info = ambilInfoFase(item.class_name);
            const warna =
              modeTampilan === "panen"
                ? info.kunciAksi === "pick_now"
                  ? "#22C55E"
                  : "#EF4444"
                : info.warna;
            const dipilih = idDipilih === item.id;
            const teksLabel =
              modeTampilan === "panen"
                ? `${info.labelAksi} · ${(item.confidence * 100).toFixed(0)}%`
                : `${info.labelId} · ${(item.confidence * 100).toFixed(0)}%`;

            return (
              <button
                key={item.id}
                type="button"
                className={`kotak-deteksi ${dipilih ? "kotak-deteksi--dipilih" : ""}`}
                style={{
                  left: kotak.left,
                  top: kotak.top,
                  width: kotak.width,
                  height: kotak.height,
                  borderColor: warna,
                }}
                onClick={() => saatPilihDeteksi(item.id)}
                title={`${info.labelId} (${(item.confidence * 100).toFixed(1)}%)`}
              >
                <span className="kotak-deteksi__label" style={{ backgroundColor: warna }}>
                  {teksLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
