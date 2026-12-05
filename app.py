import sys
import json
from pathlib import Path
import spaces
import gradio as gr

ROOT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT_DIR / "backend"))

from app.konfigurasi import muat_pengaturan
from app.layanan.layanan_deteksi import LayananDeteksiKopi

pengaturan = muat_pengaturan()
layanan_deteksi = LayananDeteksiKopi(
    path_model=pengaturan.path_model,
    ukuran_citra=pengaturan.ukuran_citra,
    ambang_confidence=pengaturan.ambang_confidence,
)

@spaces.GPU(duration=30)
def proses_deteksi_kopi(path_gambar: str, metode_denoise: str = "median") -> str:
    if not path_gambar:
        return json.dumps({"error": "Gambar tidak ditemukan"})
    with open(path_gambar, "rb") as f:
        isi_file = f.read()
    hasil = layanan_deteksi.deteksi_dari_bytes(isi_file, metode_denoise)
    return json.dumps(hasil)

folder_static = ROOT_DIR / "backend" / "static"

tampilan_web = (
    '<iframe src="/gradio_api/file=backend/static/index.html" '
    'style="position:fixed;inset:0;width:100vw;height:100vh;border:none;margin:0;padding:0;z-index:9999;background:#fff;" '
    'allow="camera; clipboard-read; clipboard-write"></iframe>'
)

css_layar_penuh = """
footer { display: none !important; }
.gradio-container { padding: 0 !important; margin: 0 !important; max-width: 100% !important; }
"""

with gr.Blocks(title="KopiVision ID") as demo:
    gr.HTML(tampilan_web)
    with gr.Row(visible=False):
        input_img = gr.Image(type="filepath")
        input_denoise = gr.Textbox(value="median")
        output_json = gr.Textbox()
        btn_api = gr.Button()
        btn_api.click(
            fn=proses_deteksi_kopi,
            inputs=[input_img, input_denoise],
            outputs=output_json,
            api_name="deteksi_kopi",
        )

if __name__ == "__main__":
    demo.launch(
        server_name="0.0.0.0",
        server_port=7860,
        css=css_layar_penuh,
        allowed_paths=[str(folder_static)],
    )
