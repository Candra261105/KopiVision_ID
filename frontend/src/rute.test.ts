import { afterEach, describe, expect, it, vi } from "vitest";
import { BacaRute, gulirKeBagian, judulUntukRute, pindahKeRute } from "./rute";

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
      location: { pathname: "/", hash: "" },
    });

    pindahKeRute("deteksi");

    expect(pushState).toHaveBeenCalledWith({}, "", "/deteksi");
    expect(dispatchEvent).toHaveBeenCalledWith(expect.any(Event));
  });

  it("tidak menambah history entry ketika route target sudah aktif", () => {
    const pushState = vi.fn();
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", {
      history: { pushState },
      dispatchEvent,
      location: { pathname: "/deteksi", hash: "" },
    });

    pindahKeRute("deteksi");

    expect(pushState).not.toHaveBeenCalled();
    expect(dispatchEvent).not.toHaveBeenCalled();
  });

  it("dapat mengarahkan ke section landing dari route lain", () => {
    const pushState = vi.fn();
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", {
      history: { pushState },
      dispatchEvent,
      location: { pathname: "/deteksi", hash: "" },
    });

    pindahKeRute("beranda", "jenis-buah");

    expect(pushState).toHaveBeenCalledWith({}, "", "/#jenis-buah");
  });

  it("menggulir ke anchor setelah landing selesai dirender", () => {
    const scrollIntoView = vi.fn();
    const getElementById = vi.fn(() => ({ scrollIntoView }));
    vi.stubGlobal("document", { getElementById });

    gulirKeBagian("jenis-buah");

    expect(getElementById).toHaveBeenCalledWith("jenis-buah");
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  });

  it("menggulir tanpa animasi ketika reduced motion aktif", () => {
    const scrollIntoView = vi.fn();
    const getElementById = vi.fn(() => ({ scrollIntoView }));
    vi.stubGlobal("window", {
      matchMedia: vi.fn(() => ({ matches: true })),
    });
    vi.stubGlobal("document", { getElementById });

    gulirKeBagian("jenis-buah");

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
  });

  it("memberi judul dokumen sesuai halaman aktif", () => {
    expect(judulUntukRute("beranda")).toBe("KopiVision ID — Membaca Kematangan Buah Kopi");
    expect(judulUntukRute("deteksi")).toBe("Deteksi Buah Kopi — KopiVision ID");
  });
});
