import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HeroKopiVision } from "./HeroKopiVision";
import { BagianManifestoKopi } from "./BagianManifestoKopi";

describe("hero editorial KopiVision ID", () => {
  it("memakai komposisi hero referensi: copy kiri, carousel foto asli di kanan", () => {
    const markup = renderToStaticMarkup(<HeroKopiVision saatPindah={() => undefined} />);

    expect(markup).toContain('id="beranda"');
    expect(markup).toContain("hero-grid");
    expect(markup).toContain("hero-copy");
    expect(markup).toContain("hero-media");
    expect(markup).toContain("hero-korsel");
    expect(markup).toContain("hero-bingkai");
    expect(markup).toContain("hero-panggung");
    expect((markup.match(/class="hero-slide[^"]*"/g) ?? []).length).toBe(5);
    expect((markup.match(/data-posisi="0"/g) ?? []).length).toBe(1);
    expect(markup).not.toContain("hero-panah");
    expect(markup).not.toContain("Jeda gerak biji");
    expect(markup).toContain("Mulai Deteksi");
    expect(markup).toContain("Kenali cerinya");
    expect(markup).toContain('src="/media/hero/hero-1.png"');
    expect(markup).not.toContain("hero-foto-cap");
    expect((markup.match(/aria-label="Tampilkan foto /g) ?? []).length).toBe(5);
    expect(markup).not.toContain('type="file"');
  });

  it("merender manifesto besar tanpa klaim akurasi", () => {
    const markup = renderToStaticMarkup(<BagianManifestoKopi />);

    expect(markup).toContain("manifesto-editorial");
    expect(markup).toContain("Dibuat untuk yang membaca, bukan menebak.");
    expect(markup).toContain("manifesto-kata--sorot");
    expect(markup).toContain("manifesto-kata--coret");
    expect(markup).not.toMatch(/akurasi|confidence|\d+%/i);
  });
});
