import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroKopiVision } from "./HeroKopiVision";
import { BagianManifestoKopi } from "./BagianManifestoKopi";

describe("hero editorial KopiVision ID", () => {
  it("memisahkan headline di kiri dari media berlapis dan panel di kanan", () => {
    const markup = renderToStaticMarkup(<HeroKopiVision saatPindah={() => undefined} />);

    expect(markup).toContain("hero-editorial-split");
    expect(markup).toContain("hero-editorial-copy");
    expect(markup).toContain("hero-editorial-media");
    expect(markup).toContain("hero-editorial-image--back");
    expect(markup).toContain("hero-editorial-image--front");
    expect(markup).toContain("Pratinjau laporan");
    expect(markup).toContain("Mulai Deteksi");
    expect(markup).toContain('src="/media/hero/hero-6.jpg"');
    expect(markup).not.toContain('type="file"');
  });

  it("merender manifesto besar tanpa klaim akurasi", () => {
    const markup = renderToStaticMarkup(<BagianManifestoKopi />);

    expect(markup).toContain("manifesto-editorial");
    expect(markup).toContain("Warna bukan sekadar warna.");
    expect(markup).toContain("tanda");
    expect(markup).not.toMatch(/akurasi|confidence|\d+%/i);
  });
});
