"""Extract display-sized wireframes from the supplied ACMU PDF.

Requires Pillow and Poppler's pdfimages. Original source files remain unchanged.
Upscaling improves display size but cannot recover missing source detail.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "design/source/acmu"
OUTPUT = ROOT / "public/images/projects/acmu/display"
OUTPUT.mkdir(exist_ok=True)

# The source PDF contains 1856 × 1269 raster wireframes. Extract at native
# resolution rather than enlarging the small screenshot of the full board.
with TemporaryDirectory() as temp:
    prefix = str(Path(temp) / "wire")
    subprocess.run(["pdfimages", "-png", str(ASSETS / "dashboard-wireframes.pdf"), prefix], check=True)
    indices = {"governance": 6, "jobs": 2, "discussion": 8, "mental-health": 4, "games": 10}
    for name, index in indices.items():
        with Image.open(f"{prefix}-{index:03}.png") as source:
            image = source.convert("RGB")
            # Trim the board margins and connecting arrows, retaining the browser frame.
            image = image.crop((158, 158, 1698, 1107))
            image.save(OUTPUT / f"wire-{name}.webp", lossless=True, method=6)
