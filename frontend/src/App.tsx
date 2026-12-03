import React, { useEffect, useState } from "react";
import { KAMUS_MODAL_INFORMASI } from "./data/kontenFruitscan";
import { BagianDeteksiBuah } from "./komponen/BagianDeteksiBuah";
import { BilahNavigasi } from "./komponen/BilahNavigasi";
import { PitaPengumumanKopi } from "./komponen/PitaPengumumanKopi";
import { HalamanBeranda } from "./halaman/HalamanBeranda";
import { HalamanDeteksi } from "./halaman/HalamanDeteksi";
import { BacaRute, gulirKeBagian, judulUntukRute, pindahKeRute, type NamaRute } from "./rute";

export function App() {
  const [rute, setRute] = useState<NamaRute>(() => BacaRute());
  const [kunciModalAktif, setKunciModalAktif] = useState<string | null>(null);
  const itemModalAktif = kunciModalAktif ? KAMUS_MODAL_INFORMASI[kunciModalAktif] ?? null : null;

  useEffect(() => {
    const saatRuteBerubah = () => {
      const ruteBerikutnya = BacaRute();
      if (window.location.pathname !== "/" && window.location.pathname !== "/deteksi") {
        window.history.replaceState({}, "", "/");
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

  useEffect(() => {
    if (rute !== "beranda" || !window.location.hash) return;
    const bagian = decodeURIComponent(window.location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => gulirKeBagian(bagian));
    return () => window.cancelAnimationFrame(frame);
  }, [rute]);

  function bukaDeteksi() {
    pindahKeRute("deteksi");
    setRute("deteksi");
  }

  function pindahDariNavigasi(ruteBerikutnya: NamaRute, bagian?: string) {
    pindahKeRute(ruteBerikutnya, bagian);
    if (ruteBerikutnya === "beranda" && bagian) {
      window.requestAnimationFrame(() => gulirKeBagian(bagian));
    }
  }

  if (rute === "deteksi") {
    return (
      <div className="wadah-kopivision halaman-beranda-kopivision">
        <a className="tautan-lewati" href="#konten-utama">Lewati ke konten utama</a>
        <div className="kepala-situs">
          <PitaPengumumanKopi saatPindah={() => pindahKeRute("deteksi")} />
          <BilahNavigasi ruteAktif="deteksi" saatPindah={pindahDariNavigasi} />
        </div>
        <main id="konten-utama">
          <HalamanDeteksi saatKembali={() => pindahKeRute("beranda")} />
        </main>
      </div>
    );
  }

  return (
    <div className="wadah-kopivision">
      <a className="tautan-lewati" href="#konten-utama">Lewati ke konten utama</a>
      <div className="kepala-situs">
        <PitaPengumumanKopi saatPindah={bukaDeteksi} />
        <BilahNavigasi ruteAktif="beranda" saatPindah={pindahKeRute} />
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
