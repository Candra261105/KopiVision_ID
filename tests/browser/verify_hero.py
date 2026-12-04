"""Regresi carousel: putaran, fokus, reduced motion dan target sentuh."""

import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

from verify_landing import BROWSER, URL


BUKTI = Path(os.environ.get("KOPIVISION_BUKTI", str(
    Path(os.environ["LOCALAPPDATA"]) / "Temp/opencode/kv-polish-20261204"
)))


def verifikasi():
    BUKTI.mkdir(parents=True, exist_ok=True)
    hasil = {}
    with sync_playwright() as p:
        opsi = {"headless": True}
        if BROWSER:
            opsi["executable_path"] = BROWSER
        browser = p.chromium.launch(**opsi)
        page = browser.new_page(viewport={"width": 1440, "height": 900})
        galat = []
        page.on("pageerror", lambda e: galat.append(str(e)))
        page.goto(URL, wait_until="networkidle")
        page.locator(".hero-korsel").focus()
        page.mouse.move(0, 0)
        page.wait_for_function("""()=>[...document.querySelectorAll('.hero-slide')]
            .every(e=>e.complete && e.naturalWidth>0)""")
        for lebar, tinggi in [(1440, 900), (768, 1024), (390, 844)]:
            page.set_viewport_size({"width": lebar, "height": tinggi})
            page.evaluate("scrollTo({top:0,behavior:'instant'})")
            page.wait_for_timeout(500)
            assert page.evaluate("document.documentElement.scrollWidth-innerWidth") == 0
            page.screenshot(path=str(BUKTI / f"hero-{lebar}.png"))
        page.set_viewport_size({"width": 1440, "height": 900})
        page.wait_for_timeout(500)
        nav = page.locator(".daftar-nav-desktop a").evaluate_all(
            "(els)=>els.map(e=>e.getAttribute('href'))"
        )
        assert nav == ["#beranda", "#fase-kopi", "#jenis-buah", "#tentang-kami"], nav
        hasil["menu"] = nav
        hasil["judul_fase_sejajar"] = page.evaluate("""()=>{
            const fase=document.querySelector('.kepala-fase').getBoundingClientRect();
            const hero=document.querySelector('.hero-copy').getBoundingClientRect();
            return Math.abs(fase.left-hero.left)<2;
        }""")
        assert hasil["judul_fase_sejajar"], "Judul fase tidak sejajar dengan tepi konten halaman"

        # Fokus dan hover harus berdiri sendiri. Pointer keluar bukan izin autoplay.
        page.locator(".hero-korsel").hover()
        page.locator(".hero-korsel").focus()
        page.mouse.move(0, 0)
        awal = page.locator(".hero-slide--aktif").get_attribute("src")
        page.wait_for_timeout(5300)
        tetap = page.locator(".hero-slide--aktif").get_attribute("src")
        hasil["pause_fokus"] = awal == tetap

        # Perubahan preferensi OS ketika halaman sudah terbuka juga harus berlaku.
        page.locator(".tombol-utama-kopivision").focus()
        page.emulate_media(reduced_motion="reduce")
        awal = page.locator(".hero-slide--aktif").get_attribute("src")
        page.wait_for_timeout(5300)
        hasil["reduced_motion_live"] = awal == page.locator(".hero-slide--aktif").get_attribute("src")
        hasil["tanpa_transisi"] = page.locator(".hero-slide").first.evaluate(
            "(e)=>getComputedStyle(e).transitionDuration"
        ) == "0s"
        page.emulate_media(reduced_motion="no-preference")
        page.locator(".hero-jeda").focus()
        page.emulate_media(reduced_motion="reduce")
        page.wait_for_timeout(100)
        page.emulate_media(reduced_motion="no-preference")
        page.wait_for_timeout(100)
        page.locator(".tombol-utama-kopivision").focus()
        awal = page.locator(".hero-slide--aktif").get_attribute("src")
        page.wait_for_timeout(5300)
        hasil["pulih_setelah_preferensi"] = awal != page.locator(".hero-slide--aktif").get_attribute("src")
        page.locator(".hero-korsel").focus()

        # Ukur transform foto yang sama: awal, tengah gerak, akhir.
        page.locator(".hero-titik-latar button").nth(0).click()
        page.locator(".hero-korsel").focus()
        page.wait_for_timeout(1000)
        foto = page.locator(".hero-slide").nth(1)
        sebelum = foto.evaluate("(e)=>getComputedStyle(e).transform")
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(180)
        tengah = foto.evaluate("(e)=>getComputedStyle(e).transform")
        page.screenshot(path=str(BUKTI / "putaran-tengah.png"))
        page.wait_for_timeout(1000)
        akhir = foto.evaluate("(e)=>getComputedStyle(e).transform")
        assert sebelum != tengah != akhir, [sebelum, tengah, akhir]
        assert "matrix3d" in tengah
        hasil["putaran"] = True

        page.locator(".hero-titik-latar button").nth(4).click()
        page.locator(".hero-korsel").focus()
        page.wait_for_timeout(1000)
        page.keyboard.press("ArrowRight")
        page.wait_for_timeout(180)
        page.screenshot(path=str(BUKTI / "wrap-tengah.png"))
        page.wait_for_timeout(1000)
        assert page.locator(".hero-slide--aktif").get_attribute("src").endswith("hero-1.png")
        assert page.locator('.hero-slide[data-posisi="0"]').count() == 1
        hasil["wrap_5_ke_1"] = True
        for n in [3, 0, 4, 1]:
            page.locator(".hero-titik-latar button").nth(n).click()
        page.locator(".hero-korsel").focus()
        page.wait_for_timeout(1000)
        assert page.locator(".hero-slide--aktif").get_attribute("src").endswith("hero-3.png")
        hasil["klik_cepat"] = True
        ukuran = page.locator(".hero-titik-latar button").evaluate_all(
            "(els)=>els.map(e=>({w:e.offsetWidth,h:e.offsetHeight}))"
        )
        hasil["target_sentuh"] = all(v["w"] >= 44 and v["h"] >= 44 for v in ukuran)
        page.set_viewport_size({"width": 390, "height": 844})
        page.wait_for_timeout(500)
        hasil["menu_sentuh"] = page.locator(".tombol-menu-mobile").evaluate(
            "(e)=>e.offsetWidth>=44 && e.offsetHeight>=44"
        )
        hasil["caption_terbaca"] = page.locator(".hero-keterangan p > span:last-child").evaluate(
            "(e)=>parseFloat(getComputedStyle(e).fontSize)>=12"
        )
        hasil["tanpa_label_hiasan"] = page.locator(".hero-chip").count() == 0
        for lebar, tinggi in [(1440, 900), (768, 1024), (390, 844)]:
            page.set_viewport_size({"width": lebar, "height": tinggi})
            for bagian in ["beranda", "fase-kopi", "penjelasan-deteksi", "jenis-buah", "kelompok"]:
                page.locator(f"#{bagian}").evaluate(
                    "(e)=>e.scrollIntoView({behavior:'instant',block:'start'})"
                )
                page.wait_for_timeout(700)
                page.locator(".hero-korsel").evaluate("(e)=>e.blur()")
                page.screenshot(path=str(BUKTI / f"{bagian}-{lebar}.png"))
        hasil["galat"] = galat
        browser.close()
    print(json.dumps(hasil, indent=2))
    assert hasil["pause_fokus"], "Autoplay berjalan setelah pointer keluar meskipun carousel fokus"
    assert hasil["reduced_motion_live"], "Autoplay tidak merespons perubahan reduced motion"
    assert hasil["pulih_setelah_preferensi"], "Status fokus tertinggal setelah reduced motion berubah"
    assert hasil["tanpa_transisi"]
    assert hasil["target_sentuh"], "Target titik carousel kurang dari 44 px"
    assert hasil["menu_sentuh"], "Target menu seluler kurang dari 44 px"
    assert hasil["caption_terbaca"], "Keterangan foto terlalu kecil di HP"
    assert hasil["tanpa_label_hiasan"], "Label hiasan masih mendahului judul"
    assert galat == []
    return hasil


if __name__ == "__main__":
    verifikasi()
