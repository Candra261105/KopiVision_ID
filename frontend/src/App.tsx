import React, { useEffect, useState } from "react";
import { KAMUS_MODAL_INFORMASI } from "./data/kontenKopivision";
import { BilahNavigasi } from "./komponen/BilahNavigasi";
import { PitaPengumumanKopi } from "./komponen/PitaPengumumanKopi";
import { HalamanBeranda } from "./halaman/HalamanBeranda";
import { HalamanDeteksi } from "./halaman/HalamanDeteksi";
import { AKAR_APLIKASI, ApakahRuteDikenal, BacaRute, judulUntukRute, pindahKeRute, type NamaRute } from "./rute";

export function App() {
  const [rute, setRute] = useState<NamaRute>(() => BacaRute());
  const [kunciModalAktif, setKunciModalAktif] = useState<string | null>(null);
  const itemModalAktif = kunciModalAktif ? KAMUS_MODAL_INFORMASI[kunciModalAktif] ?? null : null;

  useEffect(() => {
    const saatRuteBerubah = () => {
      const ruteBerikutnya = BacaRute();
      if (!ApakahRuteDikenal()) {
        window.history.replaceState({}, "", `${AKAR_APLIKASI}/`);
        setRute("beranda");
        return;
      }
      setRute(ruteBerikutnya);
    };

    window.addEventListener("popstate", saatRuteBerubah);
    saatRuteBerubah();
    return () => window.removeEventListener("popstate", saatRuteBerubah);
  }, []);

  useEffect(() => {
    document.title = judulUntukRute(rute);
  }, [rute]);

  function navigasiKe(ruteTujuan: NamaRute, bagian?: string) {
    pindahKeRute(ruteTujuan, bagian);
    setRute(ruteTujuan);
  }

  function bukaDeteksi() {
    navigasiKe("deteksi");
  }

  if (rute === "deteksi") {
    return (
      <div className="wadah-kopivision tema-deteksi">
        <a className="tautan-lewati" href="#konten-utama">Lewati ke konten utama</a>
        <div className="kepala-situs">
          <PitaPengumumanKopi saatPindah={bukaDeteksi} />
          <BilahNavigasi ruteAktif="deteksi" saatPindah={navigasiKe} />
        </div>
        <main id="konten-utama">
          <HalamanDeteksi saatKembali={() => navigasiKe("beranda")} />
        </main>
      </div>
    );
  }

  return (
    <div className="wadah-kopivision" data-home-m>
      <a className="tautan-lewati" href="#konten-utama">Lewati ke konten utama</a>
      <div className="kepala-situs">
        <PitaPengumumanKopi saatPindah={bukaDeteksi} />
        <BilahNavigasi ruteAktif="beranda" saatPindah={navigasiKe} />
      </div>
      <main id="konten-utama">
        <HalamanBeranda
          saatPindah={bukaDeteksi}
          itemModal={itemModalAktif}
          saatBukaInfo={setKunciModalAktif}
          saatTutupInfo={() => setKunciModalAktif(null)}
        />
      </main>
    </div>
  );
}

export default App;
