/** @vitest-environment jsdom */

import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.hoisted(() => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({ matches: false, addListener: () => undefined, removeListener: () => undefined }),
  });
});

import { App } from "./App";

afterEach(() => {
  window.history.replaceState({}, "", "/");
});

describe("shell route KopiVision ID", () => {
  it("merender landing tanpa workspace upload", () => {
    window.history.replaceState({}, "", "/");

    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain("pita-pengumuman-kopi");
    expect(markup).toContain("Navigasi utama KopiVision ID");
    expect(markup).not.toMatch(/<input[^>]+type="file"/i);
  });

  it("merender announcement dan workspace upload pada route deteksi", () => {
    window.history.replaceState({}, "", "/deteksi");

    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain("pita-pengumuman-kopi");
    expect(markup).toContain("Deteksi Buah Kopi");
    expect(markup).toMatch(/<input[^>]+type="file"/i);
  });

  it("menggunakan landing sebagai fallback untuk route tidak dikenal", () => {
    window.history.replaceState({}, "", "/route-yang-tidak-ada");

    const markup = renderToStaticMarkup(<App />);

    expect(markup).toContain("Baca kematangan");
    expect(markup).not.toContain("Deteksi Buah Kopi");
  });
});
