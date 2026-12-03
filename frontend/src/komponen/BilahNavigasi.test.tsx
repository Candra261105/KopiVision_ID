import { describe, expect, it } from "vitest";
import { seksiAwalUntukRute } from "./BilahNavigasi";

describe("state navigasi KopiVision ID", () => {
  it("memulai state aktif sesuai route yang sedang dibuka", () => {
    expect(seksiAwalUntukRute("deteksi")).toBe("deteksi");
    expect(seksiAwalUntukRute("beranda")).toBe("beranda");
  });
});
