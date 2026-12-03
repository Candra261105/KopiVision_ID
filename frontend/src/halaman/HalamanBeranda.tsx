import React, { useRef } from "react";
import { BagianAnggota } from "../komponen/BagianAnggota";
import { BagianCeritaKopi } from "../komponen/BagianCeritaKopi";
import { BagianFaseKopi } from "../komponen/BagianFaseKopi";
import { BagianManifestoKopi } from "../komponen/BagianManifestoKopi";
import { BagianPenjelasanDeteksi } from "../komponen/BagianPenjelasanDeteksi";
import { BagianProsesKopiVision } from "../komponen/BagianProsesKopiVision";
import { BagianTentangKami } from "../komponen/BagianTentangKami";
import { HeroKopiVision } from "../komponen/HeroKopiVision";
import { ModalInformasi } from "../komponen/ModalInformasi";
import { TepiSobek } from "../komponen/TepiSobek";
import { useGerakKopiVision } from "../animasi/useGerakKopiVision";
import type { ItemInfoModal } from "../tipe";

interface PropertiHalamanBeranda {
  saatPindah: () => void;
  itemModal: ItemInfoModal | null;
  saatBukaInfo: (kunci: string) => void;
  saatTutupInfo: () => void;
}

export function HalamanBeranda({ saatPindah, itemModal, saatBukaInfo, saatTutupInfo }: PropertiHalamanBeranda) {
  const halamanRef = useRef<HTMLDivElement | null>(null);
  useGerakKopiVision(halamanRef);

  return (
    <div ref={halamanRef} className="halaman-beranda-kopivision">
      <HeroKopiVision saatPindah={saatPindah} />
      <TepiSobek atas="#f0ede8" bawah="#0d0d0d" />
      <BagianManifestoKopi />
      <TepiSobek atas="#0d0d0d" bawah="#121212" />
      <BagianProsesKopiVision />
      <BagianPenjelasanDeteksi saatPindah={saatPindah} />
      <TepiSobek atas="#111111" bawah="#efe4cf" />
      <BagianCeritaKopi saatBukaInfo={saatBukaInfo} />
      <TepiSobek atas="#efe4cf" bawah="#e06d2d" />
      <BagianFaseKopi />
      <TepiSobek atas="#e06d2d" bawah="#20382a" />
      <BagianAnggota />
      <BagianTentangKami saatBukaInfo={saatBukaInfo} saatPindah={saatPindah} />
      <ModalInformasi item={itemModal} saatTutup={saatTutupInfo} />
    </div>
  );
}
