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
      <BagianManifestoKopi />
      <BagianProsesKopiVision />
      <BagianPenjelasanDeteksi saatPindah={saatPindah} />
      <BagianCeritaKopi saatBukaInfo={saatBukaInfo} />
      <BagianFaseKopi />
      <BagianAnggota />
      <BagianTentangKami saatBukaInfo={saatBukaInfo} saatPindah={saatPindah} />
      <ModalInformasi item={itemModal} saatTutup={saatTutupInfo} />
    </div>
  );
}
