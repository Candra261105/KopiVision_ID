import { afterEach, describe, expect, it, vi } from "vitest";
import { ambilInfoModel, deteksiGambar, mintaPenjelasanAI } from "./api";
import type { ResponsPrediksi } from "./tipe";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("api KopiVision", () => {
  it("mengambil info model dari /api/model-info", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ name: "cherrypicker_coffee.pt", mode: "custom", model_available: true, classes: [], stage_classes: [], limitation: "" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const hasil = await ambilInfoModel();
    expect(hasil.name).toBe("cherrypicker_coffee.pt");
    expect(fetchMock).toHaveBeenCalledWith("http://127.0.0.1:8000/api/model-info", { signal: undefined });
  });

  it("mengirim FormData file snapshot.jpg ke /api/predict/image", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ model_available: true, mode: "custom", detections: [], message: "", limitation: "", original_image: null, enhanced_image: null, enhancement_status: "unchanged", enhancement_steps: [], quality: null, capabilities: {}, recommendations: [], ai: null, inspection_id: "id-1" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await deteksiGambar(new Blob(["img"], { type: "image/jpeg" }));
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("http://127.0.0.1:8000/api/predict/image");
    expect(init.method).toBe("POST");
    const form = init.body as FormData;
    const dikirim = form.get("file") as File;
    expect(dikirim.name).toBe("snapshot.jpg");
  });

  it("mengirim inspection_id ke /api/explain", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ status: "unavailable", detail: "", summary: "", recommendations: [], uncertainties: [], disclaimer: "" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const prediksi = { inspection_id: "insp-123" } as ResponsPrediksi;
    await mintaPenjelasanAI(prediksi);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("http://127.0.0.1:8000/api/explain");
    expect(init.body).toBe(JSON.stringify({ inspection_id: "insp-123" }));
  });
});
