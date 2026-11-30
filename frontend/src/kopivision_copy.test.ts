// @ts-expect-error @types/node tidak dipasang di frontend; Vitest berjalan di Node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const sources = [
  "index.html",
  "package.json",
  "src/App.tsx",
  "src/components/NavigasiAtas.tsx",
  "src/components/BagianHero.tsx",
  "src/components/BagianPrinsip.tsx",
  "src/components/SpektrumFase.tsx",
  "src/components/AlurKebun.tsx",
  "src/components/StudioDeteksi.tsx",
  "src/components/KanvasDeteksi.tsx",
  "src/components/CatatanKaki.tsx",
]
  .map((path) => readFileSync(path, "utf-8"))
  .join("\n");

const css = readFileSync("src/styles.css", "utf-8");

describe("identitas KopiVision", () => {
  it("memakai merek dan istilah baru", () => {
    expect(sources).toContain("KOPIVISION · ID");
    expect(sources).toContain("Mode Panen");
    expect(sources).not.toMatch(/Action View|CHERRYPICKER ·|CherryPicker Lab|fruitvision-id-frontend/);
  });

  it("tidak menyisakan selector lama", () => {
    expect(sources + css).not.toMatch(/roaster-app|apoc-btn|hero2|bf-layer|hs__track|perk__|\.bbox\b|fruit-upload/);
    expect(css).not.toMatch(/@keyframes pt-word|\.class-breakdown|--apoc-orange/);
    expect(css).toContain("--oranye-kopi");
    expect(css).toContain("@keyframes goyang-biji");
  });
});
