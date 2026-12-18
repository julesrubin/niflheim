"""Resize chosen trip photos to web-ready WebP in the git-ignored public/trip-photos/<slug>/.

usage: python3 -I scripts/prepare_photos.py <slug> <source-folder> <file> [<file> ...]

<source-folder> is a folder of ~/Pictures/voyages-travel-agency (pre-sorted by hand).
Output names are the source names with a .webp extension, which is what `photo(slug, file)` expects.
EXIF orientation is applied. Longest side is capped at 1600px.
"""

import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCES = Path.home() / "Pictures" / "voyages-travel-agency"
MAX_SIDE = 1600


def main() -> int:
    if len(sys.argv) < 4:
        print(__doc__)
        return 2
    slug, folder, *files = sys.argv[1:]
    out_dir = ROOT / "public" / "trip-photos" / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    for name in files:
        src = SOURCES / folder / name
        if not src.is_file():
            print(f"missing: {src}", file=sys.stderr)
            return 1
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.thumbnail((MAX_SIDE, MAX_SIDE))
            dest = out_dir / (src.stem + ".webp")
            im.save(dest, "WEBP", quality=80)
            print(f"{dest.name}  {im.width}x{im.height}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
