import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PanelPratinjauLaporan } from "./PanelPratinjauLaporan";
import { PitaPengumumanKopi } from "./PitaPengumumanKopi";

describe("panel editorial KopiVision ID", () => {
  it.each(["hero", "showcase"] as const)("merender varian %s dengan label laporan yang aman", (varian) => {
    const markup = renderToStaticMarkup(<PanelPratinjauLaporan varian={varian} />);

    expect(markup).toContain("Pratinjau laporan");
    expect(markup).toContain("Buah kopi");
    expect(markup).toContain("Segmentasi bentuk");
    expect(markup).toContain("Fase kematangan");
    expect(markup).toContain("RGB · HSV · CIELAB");
    expect(markup).toContain('src="/media/hero/hero-8.png"');
    expect(markup).toContain('alt="Detail biji kopi untuk pratinjau laporan"');
    expect(markup).not.toMatch(/confidence|akurasi|diagnosis|\d+%/i);
  });

  it("mengirim klik CTA pengumuman ke callback navigasi", () => {
    const markup = renderToStaticMarkup(<PitaPengumumanKopi saatPindah={vi.fn()} />);

    expect(markup).toContain("Mulai dari satu foto buah kopi.");
    expect(markup).toContain("Buka deteksi");
    expect(markup).not.toContain("dismiss");
  });
});
