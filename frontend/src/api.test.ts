import { afterEach, describe, expect, it, vi } from "vitest";
import {
  WARNA_KELAS,
  ambilLabelSingkat,
  deteksiDariUrlContoh,
  deteksiGambar,
} from "./api";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("api FRUITSCAN", () => {
  it("memetakan warna kelas dan label singkat sesuai notebook PCT", () => {
    expect(WARNA_KELAS.unripe).toBe("rgb(46, 204, 113)");
    expect(WARNA_KELAS.semi_ripe).toBe("rgb(241, 196, 15)");
    expect(WARNA_KELAS.ripe).toBe("rgb(231, 76, 60)");
    expect(WARNA_KELAS.overripe).toBe("rgb(142, 68, 173)");
    expect(WARNA_KELAS.dry).toBe("rgb(90, 90, 90)");

    expect(ambilLabelSingkat("unripe")).toBe("Mentah");
    expect(ambilLabelSingkat("semi_ripe")).toBe("Setengah Matang");
    expect(ambilLabelSingkat("ripe")).toBe("Matang");
    expect(ambilLabelSingkat("overripe")).toBe("Lewat Matang");
    expect(ambilLabelSingkat("dry")).toBe("Kering / Cacat");
  });

  it("mengirim FormData dengan field gambar dan metode_denoise ke /api/deteksi-gambar", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          diagnosis: { kecerahan: 110, kontras: 38.2, ketajaman: 25.1, status: "Baik" },
          citra_asli: "data:image/jpeg;base64,a",
          citra_grayscale: "data:image/jpeg;base64,b",
          citra_perbaikan: "data:image/jpeg;base64,c",
          daftar_objek: [],
        }),
        { status: 200 },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const berkas = new File(["isi"], "kopi.jpg", { type: "image/jpeg" });
    await deteksiGambar(berkas, "gaussian");

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/deteksi-gambar");
    expect(init.method).toBe("POST");
    const form = init.body as FormData;
    const dikirim = form.get("gambar") as File;
    expect(dikirim.name).toBe("kopi.jpg");
    expect(form.get("metode_denoise")).toBe("gaussian");
  });

  it("melempar pesan error Bahasa Indonesia saat server menolak permintaan", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ detail: "Berkas gambar kosong." }), { status: 400 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const berkas = new File(["isi"], "kopi.jpg", { type: "image/jpeg" });
    await expect(deteksiGambar(berkas)).rejects.toThrow("Berkas gambar kosong.");
  });

  it("mengambil foto contoh lokal dan mengirimkannya ke endpoint deteksi", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(new Blob(["contoh"], { type: "image/jpeg" }), { status: 200 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            diagnosis: { kecerahan: 110, kontras: 38.2, ketajaman: 25.1, status: "Baik" },
            citra_asli: "data:image/jpeg;base64,a",
            citra_grayscale: "data:image/jpeg;base64,b",
            citra_perbaikan: "data:image/jpeg;base64,c",
            daftar_objek: [],
          }),
          { status: 200 },
        ),
      );
    vi.stubGlobal("fetch", fetchMock);

    await deteksiDariUrlContoh("/media/contoh_pct/contoh_1.jpg", "contoh_1.jpg", "median");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][0]).toBe("/media/contoh_pct/contoh_1.jpg");
    expect(fetchMock.mock.calls[1][0]).toBe("/api/deteksi-gambar");
  });
});
