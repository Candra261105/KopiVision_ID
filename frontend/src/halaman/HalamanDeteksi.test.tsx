import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HalamanDeteksi } from "./HalamanDeteksi";

describe("HalamanDeteksi", () => {
  it("menampilkan alat unggah dan kamera tanpa selector foto contoh", () => {
    const markup = renderToStaticMarkup(<HalamanDeteksi />);

    expect(markup).toContain("Deteksi Buah Kopi");
    expect(markup).toContain("Upload Foto");
    expect(markup).toContain("Buka Kamera");
    expect(markup).toContain("Jika kamera tidak tersedia");
    expect(markup).not.toMatch(/Contoh [1-4]/);
    expect(markup).not.toContain("Coba Foto Contoh");
  });
});
