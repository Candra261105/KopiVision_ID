import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HalamanBeranda } from "./HalamanBeranda";

function renderHalaman() {
  return renderToStaticMarkup(
    <HalamanBeranda
      saatPindah={() => undefined}
      itemModal={null}
      saatBukaInfo={() => undefined}
      saatTutupInfo={() => undefined}
    />,
  );
}

describe("HalamanBeranda", () => {
  it("menampilkan penjelasan deteksi dan lima fase tanpa input sample", () => {
    const markup = renderHalaman();

    expect(markup).toContain("KopiVision ID");
    expect(markup).toContain("Mulai Deteksi");
    expect(markup).toContain("5 Fase Kematangan Kopi");
    expect(markup).toContain("Hasil yang dibaca");
    expect(markup).toContain("Pratinjau laporan");
    expect(markup).toContain('href="#fase-kopi"');
    expect(markup).not.toContain('type="file"');
    expect(markup).not.toMatch(/Contoh [1-4]/);
  });

  it("memiliki target anchor fase dan skip link untuk keyboard", () => {
    const markup = renderHalaman();

    expect(markup).toContain('id="fase-kopi"');
    expect(markup).not.toContain("ARABIKA · DARI KEBUN KE CANGKIR");
  });

  it("menampilkan kartu anggota secara langsung, bukan tersembunyi di details", () => {
    const markup = renderHalaman();

    expect(markup).toContain('id="kelompok"');
    expect(markup).not.toContain("<details");
    expect(markup).toContain("kartu-anggota");
    expect((markup.match(/class="kartu-anggota"/g) ?? []).length).toBe(4);
    expect(markup).toContain("Candra Prayoga");
    expect(markup).toContain("1062309");
    expect(markup).toContain("Igus Wiyandi");
    expect(markup).not.toContain("Peran kelompok");
    expect(markup).not.toContain("peran-anggota");
  });

  it("mengikuti referensi: manifesto, spektrum fase, empat proses, showcase, lalu informasi", () => {
    const markup = renderHalaman();
    const posisi = (teks: string) => markup.indexOf(teks);

    expect(posisi('id="beranda"')).toBeLessThan(posisi("manifesto-editorial"));
    expect(posisi("manifesto-editorial")).toBeLessThan(posisi('id="fase-kopi"'));
    expect(posisi('id="fase-kopi"')).toBeLessThan(posisi('id="proses"'));
    expect(posisi('id="proses"')).toBeLessThan(posisi('id="penjelasan-deteksi"'));
    expect(posisi('id="penjelasan-deteksi"')).toBeLessThan(posisi('id="jenis-buah"'));
    expect(posisi('id="jenis-buah"')).toBeLessThan(posisi('id="kelompok"'));
    expect(posisi('id="kelompok"')).toBeLessThan(posisi('id="tentang-kami"'));
    expect(markup).not.toContain('class="kartu-spesifikasi"');
    expect(markup).not.toContain('class="kartu-mulai"');
    expect(markup).not.toContain("Kenali cara baca");
    expect(markup).not.toContain("ATRIBUSI FOTO");
  });
});
