"""Genera las imágenes web (WebP/PNG) a partir de los originales de /assets.
Los originales NO se modifican. Requiere: pip install pillow pillow-heif
Uso: python tools/optimize-images.py
"""
import os
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont
from pillow_heif import register_heif_opener

register_heif_opener()
ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "assets", ROOT / "assets" / "img"
OUT.mkdir(exist_ok=True)

PHOTOS = {  # nombre de salida: archivo original
    "limpieza-textil": "Servicio de limpieza textil.PNG",
    "sellado-textil-1": "Servicio de sellado texti 2.HEIC",   # gota sobre tela gris
    "sellado-textil-2": "Servicio de sellado texti 3.HEIC",   # gota ámbar sobre tela clara
    "sellado-textil-3": "Servicio de sellado texti.HEIC",     # gota dorada sobre tejido
    "fumigacion-1": "Fumigación.PNG",
    "fumigacion-2": "Fumigación 2.PNG",
}
for name, fname in PHOTOS.items():
    im = ImageOps.exif_transpose(Image.open(SRC / fname)).convert("RGB")
    for w in (640, 1100):
        h = round(im.height * w / im.width)
        im.resize((w, h), Image.LANCZOS).save(OUT / f"{name}-{w}.webp", quality=74, method=6)

# Logo circular con fondo transparente (el original trae esquinas blancas)
logo = Image.open(SRC / "logo.PNG").convert("RGB")
cx, cy, r = 881, 879, 836
S = 4
mask = Image.new("L", (logo.width * S, logo.height * S), 0)
ImageDraw.Draw(mask).ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], fill=255)
mask = mask.resize(logo.size, Image.LANCZOS)
rgba = logo.copy(); rgba.putalpha(mask)
rgba = rgba.crop((cx - r, cy - r, cx + r, cy + r))
for s in (96, 256, 512):
    rgba.resize((s, s), Image.LANCZOS).save(OUT / f"logo-{s}.webp", quality=90, method=6)
    if s == 96: rgba.resize((96, 96), Image.LANCZOS).save(OUT / "logo-96.png", optimize=True)
rgba.resize((64, 64), Image.LANCZOS).save(ROOT / "favicon.png", optimize=True)
rgba.resize((180, 180), Image.LANCZOS).save(ROOT / "apple-touch-icon.png", optimize=True)

# Imagen para redes (Open Graph) 1200x630
og = Image.new("RGB", (1200, 630), (11, 11, 12))
ph = ImageOps.exif_transpose(Image.open(SRC / PHOTOS["limpieza-textil"])).convert("RGB")
pw = 520; crop = ph.crop((0, 640, ph.width, 640 + round(ph.width * 630 / pw)))
og.paste(crop.resize((pw, 630), Image.LANCZOS), (680, 0))
og.paste(rgba.resize((260, 260), Image.LANCZOS), (110, 90), rgba.resize((260, 260), Image.LANCZOS))
d = ImageDraw.Draw(og)
try:
    f1 = ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", 52); f2 = ImageFont.truetype("C:/Windows/Fonts/georgiai.ttf", 34)
    d.text((110, 400), "Tapizados Limpios", font=f1, fill=(255, 255, 255))
    d.text((110, 478), "Renovando espacios", font=f2, fill=(212, 175, 90))
except OSError:
    pass
og.save(OUT / "og-image.jpg", quality=85, optimize=True)
for p in sorted(OUT.iterdir()): print(p.name, p.stat().st_size // 1024, "KB")
