import React, { useEffect, useState } from "react";
import { KAMUS_MODAL_INFORMASI } from "./data/kontenFruitscan";
import { BagianDeteksiBuah } from "./komponen/BagianDeteksiBuah";
import { BilahNavigasi } from "./komponen/BilahNavigasi";
import { HalamanBeranda } from "./halaman/HalamanBeranda";
import { HalamanDeteksi } from "./halaman/HalamanDeteksi";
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
    saatRuteBerubah();
    return () => window.removeEventListener("popstate", saatRuteBerubah);
  }, []);

  function bukaDeteksi() {
    pindahKeRute("deteksi");
    setRute("deteksi");
  }

  if (rute === "deteksi") {
    return (
      <div className="wadah-kopivision">
        <BilahNavigasi ruteAktif="deteksi" saatPindah={pindahKeRute} />
        <main>
          <HalamanDeteksi saatKembali={() => pindahKeRute("beranda")} />
        </main>
      </div>
    );
  }

  return (
    <div className="wadah-kopivision">
      <BilahNavigasi ruteAktif="beranda" saatPindah={pindahKeRute} />
      <main>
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
