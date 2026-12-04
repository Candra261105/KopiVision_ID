"""Regresi perataan judul fase dan keterbacaan informasi Arabika."""

import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright
from verify_landing import BROWSER, URL


def verifikasi():
    bukti = Path(os.environ["LOCALAPPDATA"]) / "Temp/opencode/kv-arabika-20261204"
    bukti.mkdir(parents=True, exist_ok=True)
    hasil = []
    with sync_playwright() as p:
        opsi = {"headless": True}
        if BROWSER:
            opsi["executable_path"] = BROWSER
        browser = p.chromium.launch(**opsi)
        for lebar, tinggi in [(1440, 900), (768, 1024), (390, 844)]:
            page = browser.new_page(viewport={"width": lebar, "height": tinggi})
            page.goto(URL, wait_until="networkidle")
            page.wait_for_timeout(1000)
            posisi = page.evaluate("""()=>({
                fase:document.querySelector('.kepala-fase').getBoundingClientRect().left,
                hero:document.querySelector('.hero-copy').getBoundingClientRect().left
            })""")
            assert abs(posisi["fase"] - posisi["hero"]) <= 1, posisi
            pemicu = page.get_by_role("button", name="Baca tentang Arabika", exact=True)
            pemicu.click()
            dialog = page.get_by_role("dialog")
            dialog.wait_for()
            warna = dialog.evaluate("""(e)=>{
                const luminansi = (s)=>{
                    const v=s.match(/[\\d.]+/g).slice(0,3).map(Number).map(v=>{
                        v/=255; return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
                    });
                    return .2126*v[0]+.7152*v[1]+.0722*v[2];
                };
                const s=getComputedStyle(e);
                const a=luminansi(s.color), b=luminansi(s.backgroundColor);
                return {teks:s.color,latar:s.backgroundColor,
                    kontras:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
            }""")
            assert warna["kontras"] >= 4.5, warna
            sumber = dialog.get_by_role("link", name="Baca panduan Arabika di World Coffee Research")
            assert sumber.get_attribute("href") == "https://varieties.worldcoffeeresearch.org/arabica"
            assert sumber.get_attribute("rel") == "noopener noreferrer"
            assert "Ethiopia" in dialog.inner_text()
            assert dialog.locator("p").count() >= 4
            assert dialog.evaluate("(e)=>e.scrollWidth<=e.clientWidth")
            page.screenshot(path=str(bukti / f"arabika-{lebar}.png"))
            page.keyboard.press("Escape")
            assert page.get_by_role("dialog").count() == 0
            assert pemicu.evaluate("(e)=>e===document.activeElement")
            hasil.append({"lebar": lebar, "rata_kiri": True, "kontras": warna["kontras"]})
            page.close()
        browser.close()
    print(json.dumps(hasil, indent=2))


if __name__ == "__main__":
    verifikasi()
