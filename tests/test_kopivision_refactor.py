from pathlib import Path

OLD_PATH = r"C:\Users\dragon\Downloads\FruitVision_ID"


def test_research_scripts_use_repo_root() -> None:
    for name in ("harvest_fruit_crops.py", "resolution_sweep.py", "yoloworld_prompt_sweep.py"):
        text = Path("research", name).read_text(encoding="utf-8")
        assert OLD_PATH not in text
        assert "parents[1]" in text


def test_docs_use_new_name_and_keep_colab_contract() -> None:
    assert Path("README.md").read_text(encoding="utf-8").startswith("# KopiVision ID")
    guide = Path("docs/COLAB_EXPANDED_GUIDE.md").read_text(encoding="utf-8")
    assert "KopiVision_ID" in guide
    for token in ("GPU T4", "tomato-pumpkin-lemon-expanded.zip", "best.pt", "800"):
        assert token in guide
    assert OLD_PATH not in guide
