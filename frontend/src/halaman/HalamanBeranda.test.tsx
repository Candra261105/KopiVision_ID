import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HalamanBeranda } from "./HalamanBeranda";

describe("HalamanBeranda", () => {
  it("menampilkan penjelasan deteksi dan lima fase tanpa input sample", () => {
    const markup = renderToStaticMarkup(
      <HalamanBeranda
        saatPindah={() => undefined}
        itemModal={null}
        saatBukaInfo={() => undefined}
        saatTutupInfo={() => undefined}
      />,
    );

    expect(markup).toContain("KopiVision ID");
    expect(markup).toContain("Mulai Deteksi");
    expect(markup).toContain("5 Fase Kematangan Kopi");
    expect(markup).toContain("Yang akan terbaca");
    expect(markup).not.toContain('type="file"');
    expect(markup).not.toMatch(/Contoh [1-4]/);
  });
});
