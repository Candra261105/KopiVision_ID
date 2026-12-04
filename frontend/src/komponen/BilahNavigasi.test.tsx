import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BilahNavigasi, seksiAwalUntukRute } from "./BilahNavigasi";

describe("state navigasi KopiVision ID", () => {
  it("memulai state aktif sesuai route yang sedang dibuka", () => {
    expect(seksiAwalUntukRute("deteksi")).toBe("deteksi");
    expect(seksiAwalUntukRute("beranda")).toBe("beranda");
  });

  it("merender tautan section editorial tanpa label legacy", () => {
    const markup = renderToStaticMarkup(<BilahNavigasi ruteAktif="beranda" />);

    expect(markup).not.toContain('href="#proses"');
    expect(markup).toContain('href="#fase-kopi"');
    expect(markup).toContain("Cerita Kopi");
    expect(markup).toContain("Fase Kematangan");
    expect(markup).not.toMatch(/Contoh [1-4]/);
    expect(markup).not.toContain("FRUITSCAN");
  });
});
