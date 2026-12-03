import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BagianProsesKopiVision } from "./BagianProsesKopiVision";

describe("proses editorial KopiVision ID", () => {
  it("merender track horizontal yang tetap memiliki empat langkah semantik", () => {
    const markup = renderToStaticMarkup(<BagianProsesKopiVision />);

    expect(markup).toContain("proses-editorial-track");
    expect(markup).toContain("Unggah foto");
    expect(markup).toContain("Perbaiki citra");
    expect(markup).toContain("Pisahkan buah");
    expect(markup).toContain("Baca kematangan");
    expect(markup).toContain('src="/media/story/step-1.jpg"');
    expect(markup).toContain('src="/media/story/step-4.jpg"');
    expect(markup).not.toMatch(/Contoh [1-4]/);
  });
});
