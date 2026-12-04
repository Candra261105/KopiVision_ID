import React, { useEffect, useRef } from "react";
import type { ItemInfoModal } from "../tipe";

interface PropertiModalInformasi {
  item: ItemInfoModal | null;
  saatTutup: () => void;
}

export function ModalInformasi({ item, saatTutup }: PropertiModalInformasi) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const pemicuRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;

    pemicuRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const ambilFokusabel = () =>
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ) ?? [];
    const fokusabelAwal = ambilFokusabel()[0];
    (fokusabelAwal ?? dialogRef.current)?.focus();

    const tanganiTombol = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        saatTutup();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const fokusabel = ambilFokusabel();
      if (fokusabel.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const pertama = fokusabel[0];
      const terakhir = fokusabel[fokusabel.length - 1];
      const fokusDiDalam = dialogRef.current.contains(document.activeElement);
      if (!fokusDiDalam || document.activeElement === dialogRef.current) {
        event.preventDefault();
        (event.shiftKey ? terakhir : pertama).focus();
      } else if (event.shiftKey && document.activeElement === pertama) {
        event.preventDefault();
        terakhir.focus();
      } else if (!event.shiftKey && document.activeElement === terakhir) {
        event.preventDefault();
        pertama.focus();
      }
    };

    window.addEventListener("keydown", tanganiTombol);
    return () => {
      window.removeEventListener("keydown", tanganiTombol);
      pemicuRef.current?.focus();
    };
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
        tabIndex={-1}
        ref={dialogRef}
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
        {item.sumber ? (
          <div className="sumber-modal">
            <a href={item.sumber.url} target="_blank" rel="noopener noreferrer">
              {item.sumber.label}
            </a>
            <p>Sumber lanjutan berbahasa Inggris. Dibuka di tab baru.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
