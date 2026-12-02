import React from "react";
import { BagianAnggota } from "../komponen/BagianAnggota";
import { BagianCeritaKopi } from "../komponen/BagianCeritaKopi";
import { BagianFaseKopi } from "../komponen/BagianFaseKopi";
import { BagianPenjelasanDeteksi } from "../komponen/BagianPenjelasanDeteksi";
import { BagianProsesKopiVision } from "../komponen/BagianProsesKopiVision";
import { BagianTentangKami } from "../komponen/BagianTentangKami";
import { HeroKopiVision } from "../komponen/HeroKopiVision";
import { ModalInformasi } from "../komponen/ModalInformasi";
import type { ItemInfoModal } from "../tipe";

interface PropertiHalamanBeranda {
  saatPindah: () => void;
  itemModal: ItemInfoModal | null;
  saatBukaInfo: (kunci: string) => void;
  saatTutupInfo: () => void;
}

export function HalamanBeranda({ saatPindah, itemModal, saatBukaInfo, saatTutupInfo }: PropertiHalamanBeranda) {
  return (
    <div className="halaman-beranda-kopivision">
      <HeroKopiVision saatPindah={saatPindah} />
      <BagianCeritaKopi saatBukaInfo={saatBukaInfo} />
      <BagianFaseKopi />
      <BagianPenjelasanDeteksi saatPindah={saatPindah} />
      <BagianProsesKopiVision />
      <BagianAnggota />
      <BagianTentangKami saatBukaInfo={saatBukaInfo} />
      <ModalInformasi item={itemModal} saatTutup={saatTutupInfo} />
    </div>
  );
}
