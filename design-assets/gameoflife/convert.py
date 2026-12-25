
import fitz
from PIL import Image
from pathlib import Path

source = Path("originals")
output = Path("optimized")
output.mkdir(exist_ok=True)

for file in source.glob("*.pdf"):
    with fitz.open(file) as pdf:
        page = pdf[0]

        # Crop half an inch from each edge
        rect = page.rect
        crop = fitz.Rect(
            rect.x0 + 36,
            rect.y0 + 36,
            rect.x1 - 36,
            rect.y1 - 36
        )

        if file.stem == "FinalPoster_Largeformat":
            crop.y0 += 4
            crop.y1 += 4

        elif file.stem == "FinalPoster_Mixed":
            crop.y0 -= 4
            crop.y1 -= 4

        pix = page.get_pixmap(dpi=150, clip=crop)

        img = Image.frombytes(
            "RGB",
            (pix.width, pix.height),
            pix.samples
        )

        img.save(output / f"{file.stem}.webp", quality=92)

        print(f"Converted: {file.name}")