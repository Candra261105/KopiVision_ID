import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { KanvasSegmentasi } from "./KanvasSegmentasi";
import type { ObjekKopi } from "../tipe";

const OBJEK_UJI: ObjekKopi[] = [
  {
    id: 1,
    objek: "Kopi",
    confidence_pct: 96.4,
    hasil_deteksi: {
      RGB: {
        persentase: { unripe: 2, semi_ripe: 5, ripe: 85, overripe: 5, dry: 3 },
        kategori_akhir: "Matang (Ripe)",
        kelas_kode: "ripe",
      },
      HSV: {
        persentase: { unripe: 1, semi_ripe: 4, ripe: 88, overripe: 5, dry: 2 },
        kategori_akhir: "Matang (Ripe)",
        kelas_kode: "ripe",
      },
      CIELAB: {
        persentase: { unripe: 2, semi_ripe: 3, ripe: 86, overripe: 6, dry: 3 },
        kategori_akhir: "Matang (Ripe)",
        kelas_kode: "ripe",
      },
      
    },
    keterangan_objek: ["Objek utuh"],
    verifikasi_pengguna: "Tidak perlu verifikasi",
    ukuran_citra: { width: 100, height: 100 },
    poligon: [[10, 10], [35, 10], [35, 35], [10, 35]],
  },
  {
    id: 2,
    objek: "Kopi",
    confidence_pct: 91.2,
    hasil_deteksi: {
      RGB: {
        persentase: { unripe: 80, semi_ripe: 10, ripe: 5, overripe: 3, dry: 2 },
        kategori_akhir: "Mentah (Unripe)",
        kelas_kode: "unripe",
      },
      HSV: {
        persentase: { unripe: 82, semi_ripe: 8, ripe: 4, overripe: 4, dry: 2 },
        kategori_akhir: "Mentah (Unripe)",
        kelas_kode: "unripe",
      },
      CIELAB: {
        persentase: { unripe: 78, semi_ripe: 12, ripe: 4, overripe: 3, dry: 3 },
        kategori_akhir: "Mentah (Unripe)",
        kelas_kode: "unripe",
      },
    },
    keterangan_objek: ["Objek utuh"],
    verifikasi_pengguna: "Tidak perlu verifikasi",
    ukuran_citra: { width: 100, height: 100 },
    poligon: [[60, 60], [85, 60], [85, 85], [60, 85]],
  },
];

describe("KanvasSegmentasi", () => {
  it("membuat seluruh area polygon bisa diklik dan menampilkan nomor buah", () => {
    const markup = renderToStaticMarkup(
      <KanvasSegmentasi
        gambarSrc="data:image/jpeg;base64,gambar"
        daftarObjek={OBJEK_UJI}
        ruangWarna="RGB"
        idTerpilih={1}
        saatPilihObjek={() => undefined}
      />,
    );

    expect((markup.match(/<polygon/g) ?? []).length).toBe(2);
    expect(markup).toContain('data-terpilih="true"');
    expect(markup).toContain('data-terpilih="false"');
    expect(markup).toContain('role="group"');
    expect(markup).toContain('role="button"');
    expect(markup).not.toContain('role="img"');
    expect(markup).toMatch(/<polygon[^>]*fill="transparent"/g);
    expect(markup).not.toMatch(/<polygon[^>]*fill="none"/g);
    expect(markup).not.toContain("fill-opacity");
    expect(markup).not.toContain("<circle");
    expect(markup).toContain('class="nomor-buah"');
    expect(markup).toContain(">1</text>");
    expect(markup).toContain(">2</text>");
    expect(markup).not.toContain("<rect");
    expect(markup).not.toContain("kotak-bounding");
  });
});
