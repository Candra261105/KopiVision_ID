"""Regresi browser untuk pin, keyboard, resize, reduced motion dan fallback kamera.

Jalankan frontend pada 127.0.0.1:5173 terlebih dahulu.
KOPIVISION_URL dan KOPIVISION_BROWSER dapat mengganti URL/executable browser.
"""

import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


URL = os.environ.get("KOPIVISION_URL", "http://127.0.0.1:5173")
OPERA = Path(os.environ["LOCALAPPDATA"]) / "Programs/Opera/opera.exe"
BROWSER = os.environ.get("KOPIVISION_BROWSER", str(OPERA) if OPERA.exists() else "")
UKURAN = [
    (1820, 840), (1440, 900), (1366, 768), (1280, 680),
    (1440, 600), (768, 1024), (390, 844), (320, 568), (910, 420),
]


def verifikasi():
    laporan = {"viewport": [], "galat": []}
    with sync_playwright() as p:
        opsi = {"headless": True}
        if BROWSER:
            opsi["executable_path"] = BROWSER
        browser = p.chromium.launch(**opsi)
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        page.on("pageerror", lambda err: laporan["galat"].append(str(err)))
        page.goto(f"{URL}/#fase-kopi", wait_until="networkidle")
        page.wait_for_timeout(1200)
        posisi_anchor = page.locator("#fase-kopi").evaluate("(el)=>el.getBoundingClientRect().top")
        assert 0 <= posisi_anchor <= 160, posisi_anchor
        laporan["deep_link"] = posisi_anchor
        page.goto(URL, wait_until="networkidle")
        page.wait_for_timeout(1200)

        # Hero: foto berganti sendiri tanpa klik; titik dan keyboard tetap bekerja.
        judul_awal = page.locator(".hero-keterangan-judul").inner_text()
        src_awal = page.locator(".hero-slide--aktif").get_attribute("src")
        assert src_awal.endswith(".png"), src_awal
        assert page.locator(".hero-slide").count() == 5
        assert page.locator('.hero-slide[data-posisi="0"]').count() == 1
        transform_kiri = page.locator('.hero-slide[data-posisi="-1"]').evaluate(
            "(el)=>getComputedStyle(el).transform"
        )
        assert transform_kiri != "none" and "matrix3d" in transform_kiri, transform_kiri
        assert "blur" in page.locator('.hero-slide[data-posisi="-1"]').evaluate(
            "(el)=>getComputedStyle(el).filter"
        )
        assert page.locator(".hero-panah").count() == 0
        assert page.locator(".hero-foto-cap").count() == 0
        page.wait_for_timeout(5600)
        judul_otomatis = page.locator(".hero-keterangan-judul").inner_text()
        src_otomatis = page.locator(".hero-slide--aktif").get_attribute("src")
        assert judul_otomatis != judul_awal, (judul_awal, judul_otomatis)
        assert src_otomatis != src_awal, (src_awal, src_otomatis)
        assert page.locator(".hero-biji").first.evaluate(
            "(el)=>getComputedStyle(el).animationPlayState"
        ) == "running"
        page.locator(".hero-titik-latar button").nth(0).click()
        page.wait_for_timeout(220)
        putaran_masuk = page.locator('.hero-slide[data-posisi="0"]').evaluate(
            "(el)=>getComputedStyle(el).transform"
        )
        putaran_keluar = page.locator('.hero-slide[data-posisi="-1"]').evaluate(
            "(el)=>getComputedStyle(el).transform"
        )
        assert "matrix3d" in putaran_masuk, putaran_masuk
        assert "matrix3d" in putaran_keluar, putaran_keluar
        laporan["hero_putaran"] = {"masuk": putaran_masuk[:48], "keluar": putaran_keluar[:48]}
        page.wait_for_timeout(900)
        assert page.locator(".hero-keterangan-judul").inner_text() == judul_awal
        page.locator(".hero-korsel").focus()
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(300)
        assert page.locator(".hero-keterangan-judul").inner_text() == judul_otomatis
        laporan["korsel_otomatis"] = {"awal": judul_awal, "setelah": judul_otomatis}

        # Kartu anggota tampil tanpa toggle details.
        anggota = page.evaluate("""()=>({
          jumlah:document.querySelectorAll('.kartu-anggota').length,
          tinggi:Array.from(document.querySelectorAll('.kartu-anggota')).every(el=>el.offsetHeight>200),
          detail:document.querySelectorAll('details').length
        })""")
        assert anggota["jumlah"] == 4, anggota
        assert anggota["tinggi"] is True, anggota
        assert anggota["detail"] == 0, anggota
        laporan["anggota"] = anggota

        for lebar, tinggi in UKURAN:
            page.set_viewport_size({"width": lebar, "height": tinggi})
            page.wait_for_timeout(500)
            hasil = page.evaluate("""()=>({
              width:innerWidth,height:innerHeight,
              overflow:document.documentElement.scrollWidth-innerWidth,
              header:document.querySelector('.kepala-situs').offsetHeight,
              stage:document.querySelector('.fase-pin').offsetHeight,
              mode:document.querySelector('.fase-viewport').dataset.gulir ?? 'native',
              words:document.querySelectorAll('.manifesto-kata').length
            })""")
            assert hasil["overflow"] == 0, hasil
            assert hasil["words"] == 26, hasil
            if hasil["mode"] == "terpin":
                assert hasil["stage"] <= tinggi - hasil["header"] + 2, hasil
            if lebar < 1000 or tinggi < 680:
                assert hasil["mode"] == "native", hasil
            laporan["viewport"].append(hasil)

        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(500)
        page.get_by_role("button", name="Pusatkan fase Matang (Ripe)", exact=True).focus()
        page.keyboard.press("Enter")
        page.wait_for_timeout(850)
        page.keyboard.press("Tab")
        page.keyboard.press("Tab")
        page.wait_for_timeout(850)
        fokus = page.evaluate("""()=>({
          label:document.activeElement.textContent,
          x:document.activeElement.getBoundingClientRect().left,
          right:document.activeElement.getBoundingClientRect().right,
          progress:document.querySelector('.fase-progres-angka').textContent
        })""")
        assert fokus["label"] == "Kering / Cacat", fokus
        assert 0 <= fokus["x"] and fokus["right"] <= 1440, fokus
        assert fokus["progress"] == "05 / 06", fokus
        laporan["keyboard"] = fokus
        page.emulate_media(reduced_motion="reduce")
        page.wait_for_timeout(500)
        assert page.locator(".pin-spacer").count() == 0
        assert page.locator(".manifesto-kata").first.evaluate("(el)=>getComputedStyle(el).opacity") == "1"
        page.get_by_role("button", name="Pusatkan fase Matang (Ripe)", exact=True).click()

        page.goto(f"{URL}/deteksi", wait_until="networkidle")
        page.evaluate("""()=>Object.defineProperty(navigator.mediaDevices,'getUserMedia',{
          configurable:true,value:async()=>{throw new DOMException('denied','NotAllowedError')}
        })""")
        page.get_by_role("button", name="Buka Kamera", exact=True).click()
        page.get_by_role("alert").wait_for()
        assert page.get_by_role("button", name="Gunakan Kamera Perangkat", exact=True).is_visible()
        with page.expect_file_chooser():
            page.get_by_role("button", name="Pilih Foto dari Perangkat", exact=True).click()
        laporan["kamera_fallback"] = True
        assert laporan["galat"] == [], laporan["galat"]
        browser.close()
    return laporan


if __name__ == "__main__":
    print(json.dumps(verifikasi(), indent=2))
