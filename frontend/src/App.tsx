import React, { useState } from "react";
import { KAMUS_MODAL_INFORMASI } from "./data/kontenFruitscan";
import { BagianAnggota } from "./komponen/BagianAnggota";
import { BagianBeranda } from "./komponen/BagianBeranda";
import { BagianDeteksiBuah } from "./komponen/BagianDeteksiBuah";
import { BagianFaseKopi } from "./komponen/BagianFaseKopi";
import { BagianKopiArabika } from "./komponen/BagianKopiArabika";
import { BagianTentangKami } from "./komponen/BagianTentangKami";
import { BilahNavigasi } from "./komponen/BilahNavigasi";
import { ModalInformasi } from "./komponen/ModalInformasi";

export function App() {
  const [kunciModalAktif, setKunciModalAktif] = useState<string | null>(null);
  const itemModalAktif = kunciModalAktif ? KAMUS_MODAL_INFORMASI[kunciModalAktif] ?? null : null;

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
