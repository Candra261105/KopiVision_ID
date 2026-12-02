import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HalamanDeteksi } from "./HalamanDeteksi";
import { PESAN_KAMERA_GAGAL, pesanKameraFallback } from "../komponen/BagianDeteksiBuah";

describe("HalamanDeteksi", () => {
  it("menampilkan alat unggah dan kamera tanpa selector foto contoh", () => {
    const markup = renderToStaticMarkup(<HalamanDeteksi />);

    expect(markup).toContain("Deteksi Buah Kopi");
    expect(markup).toContain("Upload Foto");
    expect(markup).toContain("Buka Kamera");
    expect(markup).toContain("Jika kamera tidak tersedia");
    expect(markup).not.toContain("Foto lapangan · siap dianalisis");
    expect(markup).not.toMatch(/Contoh [1-4]/);
    expect(markup).not.toContain("Coba Foto Contoh");
  });

  it("menyediakan pesan saat browser tidak memiliki akses kamera", () => {
    expect(pesanKameraFallback(false)).toBe(PESAN_KAMERA_GAGAL);
    expect(pesanKameraFallback(true)).toBeNull();
  });
});
