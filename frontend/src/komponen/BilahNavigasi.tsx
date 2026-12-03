import React, { useEffect, useState } from "react";
import { DAFTAR_NAVIGASI, type TautanNavigasi } from "../data/kontenFruitscan";
import {
  IkonBeranda,
  IkonDeteksi,
  IkonFaseKopi,
  IkonJenisBuah,
  IkonProses,
  IkonTentangKami,
  LogoKopiVision,
} from "./IkonVektor";
import type { NamaRute } from "../rute";

type IdSeksi = TautanNavigasi["id"];

export function seksiAwalUntukRute(rute: NamaRute): IdSeksi {
  return rute === "deteksi" ? "deteksi" : "beranda";
}

interface PropertiBilahNavigasi {
  ruteAktif?: NamaRute;
  saatPindah?: (rute: NamaRute, bagian?: string) => void;
}

function pilihIkonNav(id: IdSeksi) {
  switch (id) {
    case "beranda":
      return <IkonBeranda />;
    case "jenis-buah":
      return <IkonJenisBuah />;
    case "proses":
      return <IkonProses />;
    case "fase-kopi":
      return <IkonFaseKopi />;
    case "deteksi":
      return <IkonDeteksi />;
    case "tentang-kami":
      return <IkonTentangKami />;
  }
}

export function BilahNavigasi({ ruteAktif = "beranda", saatPindah }: PropertiBilahNavigasi) {
  const [seksiAktif, setSeksiAktif] = useState<IdSeksi>(() => seksiAwalUntukRute(ruteAktif));
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  useEffect(() => {
    setSeksiAktif(seksiAwalUntukRute(ruteAktif));
  }, [ruteAktif]);

  useEffect(() => {
    if (ruteAktif === "deteksi") return;

    const elemenSeksi = DAFTAR_NAVIGASI.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elemenSeksi.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const pengamat = new IntersectionObserver(
      (entri) => {
        const terlihat = entri
          .filter((item) => item.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (terlihat[0]?.target.id) {
          setSeksiAktif(terlihat[0].target.id as IdSeksi);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    elemenSeksi.forEach((el) => pengamat.observe(el));
    return () => pengamat.disconnect();
  }, [ruteAktif]);

  function hrefUntuk(id: IdSeksi): string {
    if (id === "deteksi") return "/deteksi";
    if (ruteAktif === "deteksi") return id === "beranda" ? "/" : `/#${id}`;
    return `#${id}`;
  }

  function tanganiKlikTautan(event: React.MouseEvent<HTMLAnchorElement>, id: IdSeksi) {
    if (id === "deteksi" && ruteAktif === "deteksi") {
      event.preventDefault();
      setMenuTerbuka(false);
      return;
    }

    if (id === "deteksi") {
      event.preventDefault();
      saatPindah?.("deteksi");
    } else if (ruteAktif === "deteksi") {
      event.preventDefault();
      saatPindah?.("beranda", id === "beranda" ? undefined : id);
    }
    setSeksiAktif(id);
    setMenuTerbuka(false);
  }

  function tanganiKlikMerek(event: React.MouseEvent<HTMLAnchorElement>) {
    if (ruteAktif === "deteksi") {
      event.preventDefault();
      saatPindah?.("beranda");
    }
    setSeksiAktif("beranda");
    setMenuTerbuka(false);
  }

  return (
    <header className="pembungkus-nav">
      <nav className="bilah-nav" aria-label="Navigasi utama KopiVision ID">
        <a
          href={ruteAktif === "deteksi" ? "/" : "#beranda"}
          className="tautan-merek"
          onClick={(event) => tanganiKlikMerek(event)}
        >
          <LogoKopiVision />
        </a>

        <ul className="daftar-nav-desktop">
          {DAFTAR_NAVIGASI.filter((item) => item.id !== "deteksi").map((item, indeks) => {
            const aktif = seksiAktif === item.id;
            return (
              <li key={item.id}>
                <a
                  href={hrefUntuk(item.id)}
                  className={`tautan-nav${aktif ? " aktif" : ""}`}
                  aria-current={aktif ? "page" : undefined}
                  onClick={(event) => tanganiKlikTautan(event, item.id)}
                >
                  <span className="nav-indeks" aria-hidden="true">
                    {String(indeks + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          className="tombol-nav-cta"
          onClick={() => {
            if (ruteAktif === "deteksi") {
              saatPindah?.("beranda");
            } else {
              saatPindah?.("deteksi");
            }
          }}
        >
          {ruteAktif === "deteksi" ? "Beranda" : "Deteksi Buah"}
          <span aria-hidden="true">↗</span>
        </button>

        <button
          type="button"
          className="tombol-menu-mobile"
          aria-expanded={menuTerbuka}
          aria-label={menuTerbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
          onClick={() => setMenuTerbuka((sebelumnya) => !sebelumnya)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuTerbuka ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {menuTerbuka ? (
        <div className="menu-mobile-panel" role="navigation" aria-label="Menu seluler">
          {DAFTAR_NAVIGASI.map((item) => {
            const aktif = seksiAktif === item.id;
            return (
              <a
                key={item.id}
                href={hrefUntuk(item.id)}
                className={`tautan-nav${aktif ? " aktif" : ""}`}
                onClick={(event) => tanganiKlikTautan(event, item.id)}
              >
                {pilihIkonNav(item.id)}
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      ) : null}
    </header>
  );
}
