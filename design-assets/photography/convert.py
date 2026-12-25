from PIL import Image, ImageOps
from pathlib import Path

folder = Path(__file__).parent
source = folder / "originals"
output = folder / "optimized"

output.mkdir(exist_ok=True)

for file in source.iterdir():
    if file.suffix.lower() in [".jpg", ".jpeg", ".png", ".webp"]:
        img = ImageOps.exif_transpose(Image.open(file))
        img = img.convert("RGB")
        img.thumbnail((1600, 1600))

        img.save(
            output / (file.stem + ".webp"),
            "WEBP",
            quality=90
        )

        print(f"Converted {file.name}")