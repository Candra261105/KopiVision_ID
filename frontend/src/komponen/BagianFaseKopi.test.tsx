import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BagianFaseKopi } from "./BagianFaseKopi";
import { BagianDeteksiBuah } from "./BagianDeteksiBuah";

describe("komposisi referensi fotografi", () => {
  it("mengurutkan lima fase dari mentah sampai kering dengan kontrol tombol asli", () => {
    const markup = renderToStaticMarkup(<BagianFaseKopi />);
    const urutan = ["unripe", "semi_ripe", "ripe", "overripe", "dry"];
    const posisi = urutan.map((kode) => markup.indexOf(`kartu-fase--${kode}`));
    expect(posisi.every((nilai) => nilai >= 0)).toBe(true);
    expect(posisi).toEqual([...posisi].sort((a, b) => a - b));
    expect((markup.match(/class="fase-pilih"/g) ?? []).length).toBe(5);
  });

  it("menyediakan area unggah dan kanvas kosong tanpa foto contoh yang menyamar sebagai unggahan", () => {
    const markup = renderToStaticMarkup(<BagianDeteksiBuah />);
    expect(markup).toContain("studio-unggah");
    expect(markup).toContain("Belum ada foto di kanvas inspeksi.");
    expect(markup).not.toContain("/media/samples/sample-mixed.jpg");
  });
});
