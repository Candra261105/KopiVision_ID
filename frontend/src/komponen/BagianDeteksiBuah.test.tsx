/** @vitest-environment jsdom */

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BagianDeteksiBuah } from "./BagianDeteksiBuah";

let root: Root | null = null;
let wadah: HTMLElement | null = null;

afterEach(() => {
  if (root && wadah) {
    act(() => root?.unmount());
    wadah.remove();
  }
  root = null;
  wadah = null;
  vi.restoreAllMocks();
});

function pasangKomponen() {
  wadah = document.createElement("div");
  document.body.appendChild(wadah);
  root = createRoot(wadah);
  act(() => root?.render(<BagianDeteksiBuah />));
  return wadah;
}

function tombolDenganTeks(teks: string, dalam: HTMLElement): HTMLButtonElement {
  const tombol = Array.from(dalam.querySelectorAll("button")).find(
    (item) => item.textContent?.includes(teks),
  );
  if (!(tombol instanceof HTMLButtonElement)) {
    throw new Error(`Tombol tidak ditemukan: ${teks}`);
  }
  return tombol;
}

describe("BagianDeteksiBuah", () => {
  it("menampilkan tombol fallback eksplisit setelah kamera ditolak", async () => {
    const getUserMedia = vi.fn().mockRejectedValue(new Error("Permission denied"));
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia },
    });
    const elemen = pasangKomponen();
    const inputKamera = elemen.querySelector<HTMLInputElement>('input[capture="environment"]');
    const inputFile = elemen.querySelector<HTMLInputElement>('input:not([capture])');
    expect(inputKamera).not.toBeNull();
    expect(inputFile).not.toBeNull();
    const klikKamera = vi.spyOn(inputKamera as HTMLInputElement, "click");
    const klikFile = vi.spyOn(inputFile as HTMLInputElement, "click");

    await act(async () => {
      tombolDenganTeks("Buka Kamera", elemen).click();
      await Promise.resolve();
    });

    expect(elemen.textContent).toContain("Kamera tidak dapat dibuka");
    const tombolKameraFallback = tombolDenganTeks("Gunakan Kamera Perangkat", elemen);
    const tombolFileFallback = tombolDenganTeks("Pilih Foto dari Perangkat", elemen);

    expect(klikKamera).not.toHaveBeenCalled();
    expect(klikFile).not.toHaveBeenCalled();

    act(() => tombolKameraFallback.click());
    expect(klikKamera).toHaveBeenCalledTimes(1);
    expect(klikFile).not.toHaveBeenCalled();

    act(() => tombolFileFallback.click());
    expect(klikFile).toHaveBeenCalledTimes(1);
  });

  it("menghentikan stream yang selesai setelah komponen dibongkar", async () => {
    let selesaikanPermintaan: ((stream: MediaStream) => void) | null = null;
    const track = { stop: vi.fn() } as unknown as MediaStreamTrack;
    const stream = { getTracks: () => [track] } as unknown as MediaStream;
    const permintaan = new Promise<MediaStream>((resolve) => {
      selesaikanPermintaan = resolve;
    });
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia: vi.fn(() => permintaan) },
    });
    const elemen = pasangKomponen();

    act(() => tombolDenganTeks("Buka Kamera", elemen).click());
    act(() => {
      root?.unmount();
      root = null;
      wadah?.remove();
      wadah = null;
    });
    await act(async () => {
      selesaikanPermintaan?.(stream);
      await permintaan;
    });

    expect(track.stop).toHaveBeenCalledTimes(1);
  });

  it("mengekspos status aktif pada pilihan denoise dan tampilan", () => {
    const elemen = pasangKomponen();

    expect(tombolDenganTeks("Median", elemen).getAttribute("aria-pressed")).toBe("true");
    expect(tombolDenganTeks("Gaussian", elemen).getAttribute("aria-pressed")).toBe("false");
  });
});
