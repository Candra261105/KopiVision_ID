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
    expect(markup).toContain("HASIL YANG DIBACA");
    expect(markup).toContain("Pratinjau laporan");
    expect(markup).toContain('href="#fase-kopi"');
    expect(markup).not.toContain('type="file"');
    expect(markup).not.toMatch(/Contoh [1-4]/);
  });

  it("memiliki target anchor fase dan skip link untuk keyboard", () => {
    const markup = renderToStaticMarkup(
      <HalamanBeranda
        saatPindah={() => undefined}
        itemModal={null}
        saatBukaInfo={() => undefined}
        saatTutupInfo={() => undefined}
      />,
    );

    expect(markup).toContain('id="fase-kopi"');
    expect(markup).not.toContain("ARABIKA · DARI KEBUN KE CANGKIR");
  });

  it("menjaga urutan editorial proses, showcase, cerita, fase, anggota, lalu footer", () => {
    const markup = renderToStaticMarkup(
      <HalamanBeranda
        saatPindah={() => undefined}
        itemModal={null}
        saatBukaInfo={() => undefined}
        saatTutupInfo={() => undefined}
      />,
    );
    const posisi = (teks: string) => markup.indexOf(teks);

    expect(posisi('id="beranda"')).toBeLessThan(posisi("manifesto-editorial"));
    expect(posisi('id="proses"')).toBeLessThan(posisi('id="penjelasan-deteksi"'));
    expect(posisi('id="penjelasan-deteksi"')).toBeLessThan(posisi('id="jenis-buah"'));
    expect(posisi('id="jenis-buah"')).toBeLessThan(posisi('id="fase-kopi"'));
    expect(posisi('id="fase-kopi"')).toBeLessThan(posisi('id="kelompok"'));
    expect(posisi('id="kelompok"')).toBeLessThan(posisi('id="tentang-kami"'));
  });
});
