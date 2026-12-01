import React, { useEffect } from "react";
import type { ItemInfoModal } from "../tipe";

interface PropertiModalInformasi {
  item: ItemInfoModal | null;
  saatTutup: () => void;
}

export function ModalInformasi({ item, saatTutup }: PropertiModalInformasi) {
  useEffect(() => {
    if (!item) return;

    const tanganiTombol = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        saatTutup();
      }
    };

    window.addEventListener("keydown", tanganiTombol);
    return () => window.removeEventListener("keydown", tanganiTombol);
  }, [item, saatTutup]);

  if (!item) return null;

  return (
    <div
      className="latar-modal"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          saatTutup();
        }
      }}
    >
      <div
        className="kotak-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-modal-informasi"
      >
        <div className="kepala-modal">
          <div>
            <h3 id="judul-modal-informasi" className="judul-modal">
              {item.judul}
            </h3>
            <p className="subjudul-modal">{item.subjudul}</p>
          </div>

          <button
            type="button"
            className="tombol-tutup-modal"
            aria-label="Tutup jendela informasi"
            onClick={saatTutup}
          >
            ✕
          </button>
        </div>

        {item.paragraf.map((teks, idx) => (
          <p key={idx} style={{ margin: "0 0 12px" }}>
            {teks}
          </p>
        ))}

        {item.poin.length > 0 ? (
          <ul className="daftar-poin-modal">
            {item.poin.map((poin, idx) => (
              <li key={idx}>{poin}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
