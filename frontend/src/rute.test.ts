import { afterEach, describe, expect, it, vi } from "vitest";
import { BacaRute, pindahKeRute } from "./rute";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("rute KopiVision ID", () => {
  it("mengenali landing, deteksi, dan mengembalikan route tidak dikenal ke beranda", () => {
    expect(BacaRute("/")).toBe("beranda");
    expect(BacaRute("/deteksi")).toBe("deteksi");
    expect(BacaRute("/abc")).toBe("beranda");
  });

  it("memindahkan route dengan History API lalu memberi tahu aplikasi", () => {
    const pushState = vi.fn();
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", {
      history: { pushState },
      dispatchEvent,
    });

    pindahKeRute("deteksi");

    expect(pushState).toHaveBeenCalledWith({}, "", "/deteksi");
    expect(dispatchEvent).toHaveBeenCalledWith(expect.any(Event));
  });

  it("dapat mengarahkan ke section landing dari route lain", () => {
    const pushState = vi.fn();
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", {
      history: { pushState },
      dispatchEvent,
    });

    pindahKeRute("beranda", "jenis-buah");

    expect(pushState).toHaveBeenCalledWith({}, "", "/#jenis-buah");
  });
});
