import React from "react";
import { LogoKopiVision } from "./IkonVektor";

interface PropertiBagianTentangKami {
  saatBukaInfo: (kunciModal: string) => void;
  saatPindah: () => void;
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

export function BagianTentangKami({ saatBukaInfo, saatPindah }: PropertiBagianTentangKami) {
  return (
    <footer id="tentang-kami" className="seksi-tentang">
      <div className="footer-cta">
        <div className="footer-cta-foto" aria-hidden="true">
          <img src="/media/phases/action-view.jpg" alt="" loading="lazy" />
        </div>
        <div className="wadah-konten footer-cta-isi">
          <p className="label-bagian-kopivision">08 / MULAI</p>
          <h2>
            Baca kebunmu.
            <br />
            <span>Mulai dari satu foto.</span>
          </h2>
          <button type="button" className="tombol-footer-kopi" onClick={saatPindah}>
            Buka Deteksi <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      <div className="panel-kaca-footer">
        <div className="wadah-konten">
          <div className="footer-atas-panel">
            <LogoKopiVision />
            <p className="deskripsi-footer">
              Website deteksi warna buah untuk mengetahui tingkat kematangan buah menggunakan
              teknologi pengolahan citra digital.
            </p>
          </div>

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

            <div className="footer-kolom-media">
              <h3 className="judul-kolom-footer">Media</h3>
              <p>
                Foto kopi disimpan lokal dan dipakai dengan atribusi. Tidak ada aset yang diambil
                dari situs referensi.
              </p>
              <a href="/media/ATTRIBUTION.md">Lihat atribusi media ↗</a>
            </div>
          </div>

          <hr className="garis-footer" />

          <div className="footer-bawah">
            <p className="hak-cipta-footer">© 2026 KOPIVISION ID</p>
            <p className="atribusi-footer">PCT106 · PENGOLAHAN CITRA DIGITAL</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
