import React from "react";
import { LogoKopiVision } from "./IkonVektor";

interface PropertiBagianTentangKami {
  saatBukaInfo: (kunciModal: string) => void;
}

const TAUTAN_INFORMASI = [
  { label: "Tentang KopiVision", kunci: "tentang-kopivision" },
  { label: "Tujuan Website", kunci: "tujuan-website" },
  { label: "Manfaat Sistem", kunci: "manfaat-sistem" },
] as const;

const TAUTAN_FITUR = [
  { label: "Deteksi Jenis Buah", kunci: "deteksi-jenis-buah" },
  { label: "Deteksi Warna Buah", kunci: "deteksi-warna-buah" },
  { label: "Tingkat Kematangan", kunci: "tingkat-kematangan" },
] as const;

export function BagianTentangKami({ saatBukaInfo }: PropertiBagianTentangKami) {
  return (
    <footer
      id="tentang-kami"
      className="seksi-tentang"
      style={{ backgroundImage: 'url("/media/phases/action-view.jpg")' }}
    >
      <div className="panel-kaca-footer">
        <div className="wadah-konten">
          <LogoKopiVision />

          <p className="deskripsi-footer">
            Website deteksi warna buah untuk mengetahui tingkat kematangan buah menggunakan teknologi pengolahan citra digital.
          </p>

          <hr className="garis-footer" />

          <div className="kisi-tautan-footer">
            <div>
              <h3 className="judul-kolom-footer">Informasi</h3>
              <ul className="daftar-tombol-footer">
                {TAUTAN_INFORMASI.map((item) => (
                  <li key={item.kunci}>
                    <button
                      type="button"
                      className="tombol-tautan-footer"
                      onClick={() => saatBukaInfo(item.kunci)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="judul-kolom-footer">Fitur Kami</h3>
              <ul className="daftar-tombol-footer">
                {TAUTAN_FITUR.map((item) => (
                  <li key={item.kunci}>
                    <button
                      type="button"
                      className="tombol-tautan-footer"
                      onClick={() => saatBukaInfo(item.kunci)}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="atribusi-footer">
            Foto kopi lokal berlisensi · <a href="/media/ATTRIBUTION.md">Lihat atribusi media</a>
          </p>

          <hr className="garis-footer" />

          <p className="hak-cipta-footer">© 2026</p>
        </div>
      </div>
    </footer>
  );
}
