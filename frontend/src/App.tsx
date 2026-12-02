import React, { useEffect, useState } from "react";
import { KAMUS_MODAL_INFORMASI } from "./data/kontenFruitscan";
import { BagianAnggota } from "./komponen/BagianAnggota";
import { BagianBeranda } from "./komponen/BagianBeranda";
import { BagianDeteksiBuah } from "./komponen/BagianDeteksiBuah";
import { BagianFaseKopi } from "./komponen/BagianFaseKopi";
import { BagianKopiArabika } from "./komponen/BagianKopiArabika";
import { BagianTentangKami } from "./komponen/BagianTentangKami";
import { BilahNavigasi } from "./komponen/BilahNavigasi";
import { ModalInformasi } from "./komponen/ModalInformasi";
import { BacaRute, pindahKeRute, type NamaRute } from "./rute";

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
    return () => window.removeEventListener("popstate", saatRuteBerubah);
  }, []);

  function bukaDeteksi() {
    pindahKeRute("deteksi");
    setRute("deteksi");
  }

  if (rute === "deteksi") {
    return (
      <div className="wadah-fruitscan">
        <BilahNavigasi />
        <main>
          <BagianDeteksiBuah />
        </main>
      </div>
    );
  }

  return (
    <div className="wadah-fruitscan">
      <BilahNavigasi />

      <main>
        <BagianBeranda />
        <BagianKopiArabika saatBukaInfo={setKunciModalAktif} />
        <BagianFaseKopi />
        <BagianDeteksiBuah />
        <BagianAnggota />
      </main>

      <BagianTentangKami saatBukaInfo={setKunciModalAktif} />

      <ModalInformasi item={itemModalAktif} saatTutup={() => setKunciModalAktif(null)} />
    </div>
  );
}

export default App;
