/** @vitest-environment jsdom */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { ModalInformasi } from "./ModalInformasi";
import type { ItemInfoModal } from "../tipe";

const ITEM_UJI: ItemInfoModal = {
  kunci: "uji",
  judul: "Judul uji",
  subjudul: "Subjudul uji",
  paragraf: ["Isi uji"],
  poin: [],
};

function pasangModal(saatTutup = () => undefined) {
  const wadah = document.createElement("div");
  document.body.appendChild(wadah);
  const root = createRoot(wadah);
  act(() => {
    root.render(<ModalInformasi item={ITEM_UJI} saatTutup={saatTutup} />);
  });
  return { root, wadah };
}

function lepasModal(root: Root, wadah: HTMLElement) {
  act(() => root.unmount());
  wadah.remove();
}

describe("ModalInformasi", () => {
  it("memulai fokus pada kontrol interaktif pertama", () => {
    const { root, wadah } = pasangModal();

    expect(document.activeElement).toBe(wadah.querySelector("button"));

    lepasModal(root, wadah);
  });

  it("memutar fokus dengan Tab dan Shift+Tab di dalam modal", () => {
    const { root, wadah } = pasangModal();
    const tombolTutup = wadah.querySelector("button");
    const dialog = wadah.querySelector<HTMLElement>('[role="dialog"]');

    expect(tombolTutup).not.toBeNull();
    expect(dialog).not.toBeNull();
    tombolTutup?.focus();

    act(() => {
      dialog?.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    });
    expect(document.activeElement).toBe(tombolTutup);

    act(() => {
      dialog?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true }),
      );
    });
    expect(document.activeElement).toBe(tombolTutup);

    lepasModal(root, wadah);
  });

  it("mengembalikan fokus ke pemicu ketika modal dibongkar", () => {
    const pemicu = document.createElement("button");
    document.body.appendChild(pemicu);
    pemicu.focus();
    const { root, wadah } = pasangModal();

    lepasModal(root, wadah);

    expect(document.activeElement).toBe(pemicu);
    pemicu.remove();
  });

  it("mengembalikan fokus ke modal jika fokus sempat keluar", () => {
    const luar = document.createElement("button");
    document.body.appendChild(luar);
    const { root, wadah } = pasangModal();
    const dialog = wadah.querySelector<HTMLElement>('[role="dialog"]');
    const tombolTutup = wadah.querySelector("button");
    luar.focus();

    act(() => {
      dialog?.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    });

    expect(document.activeElement).toBe(tombolTutup);
    lepasModal(root, wadah);
    luar.remove();
  });

  it("memasukkan kembali fokus ke kontrol pertama saat Tab dimulai dari dialog", () => {
    const { root, wadah } = pasangModal();
    const dialog = wadah.querySelector<HTMLElement>('[role="dialog"]');
    const tombolTutup = wadah.querySelector("button");
    dialog?.focus();

    act(() => {
      dialog?.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    });

    expect(document.activeElement).toBe(tombolTutup);
    lepasModal(root, wadah);
  });
});
