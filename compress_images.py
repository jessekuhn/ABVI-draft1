"""
Compress and convert website images to WebP for faster loading.
Originals (.jpg) are left untouched; new .webp files are created alongside them.
"""
from pathlib import Path
from PIL import Image

IMG_DIR = Path(r"c:\ABV-Innsbruck\Website\newWebsite2026\draft1\website\img")

# max_width, quality
RULES = {
    "hero-":    (1920, 80),
    "ig-":      (800,  82),
    "jesse-":   (600,  82),
    "laura-":   (600,  82),
    "leonard-": (600,  82),
    "leon-":    (600,  82),
    "maxime-":  (600,  82),
    "niclas-":  (600,  82),
    "noyan-":   (600,  82),
    "sarah-":   (600,  82),
}
DEFAULT = (1400, 82)

def get_rule(name):
    for prefix, rule in RULES.items():
        if name.startswith(prefix):
            return rule
    return DEFAULT

total_before = 0
total_after = 0

for jpg in sorted(IMG_DIR.glob("*.jpg")):
    max_w, quality = get_rule(jpg.stem)
    webp = jpg.with_suffix(".webp")

    img = Image.open(jpg)
    w, h = img.size
    if w > max_w:
        new_h = int(h * max_w / w)
        img = img.resize((max_w, new_h), Image.LANCZOS)

    img.save(webp, "WEBP", quality=quality, method=6)

    before = jpg.stat().st_size
    after  = webp.stat().st_size
    total_before += before
    total_after  += after
    ratio = (1 - after / before) * 100
    print(f"  {jpg.name:<28} {before/1e6:6.1f} MB  ->  {after/1e6:5.1f} MB  ({ratio:.0f}% smaller)  ->  {webp.name}")

print()
print(f"Total before : {total_before/1e6:.1f} MB")
print(f"Total after  : {total_after/1e6:.1f} MB")
print(f"Space saved  : {(total_before-total_after)/1e6:.1f} MB  ({(1-total_after/total_before)*100:.0f}%)")
print()
print("Done. Run update_html.py next to update the HTML references.")
