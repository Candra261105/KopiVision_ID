import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BagianPenjelasanDeteksi } from "./BagianPenjelasanDeteksi";

describe("showcase deteksi landing", () => {
  it("memakai komposisi editorial dengan panel pratinjau dan CTA route deteksi", () => {
    const markup = renderToStaticMarkup(<BagianPenjelasanDeteksi saatPindah={() => undefined} />);

    expect(markup).toContain("showcase-deteksi-editorial");
    expect(markup).toContain("showcase-deteksi-copy");
    expect(markup).toContain("showcase-deteksi-media");
    expect(markup).toContain("Pratinjau laporan");
    expect(markup).toContain("Buka Halaman Deteksi");
    expect(markup).toContain('src="/media/samples/sample-mixed.jpg"');
    expect(markup).not.toMatch(/confidence|akurasi|\d+%/i);
    expect(markup).not.toContain('type="file"');
    expect(markup).not.toMatch(/Contoh [1-4]/);
  });
});
