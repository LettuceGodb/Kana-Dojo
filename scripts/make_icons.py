"""Genera los iconos PNG de la app (192, 512, maskable) a partir del
símbolo de marca "文" sobre un fondo con esquinas redondeadas."""
from PIL import Image, ImageDraw, ImageFont

ACCENT = (43, 76, 126, 255)  # --accent
INK = (255, 255, 255, 255)
FONT_PATH = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"


def rounded_bg(size, radius_ratio=0.22):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    radius = int(size * radius_ratio)
    draw.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=ACCENT)
    return img


def draw_glyph(img, glyph, size, font_ratio=0.56, y_offset_ratio=0.0):
    draw = ImageDraw.Draw(img)
    font = ImageFont.truetype(FONT_PATH, int(size * font_ratio), index=0)
    bbox = draw.textbbox((0, 0), glyph, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    x = (size - w) / 2 - bbox[0]
    y = (size - h) / 2 - bbox[1] + size * y_offset_ratio
    draw.text((x, y), glyph, font=font, fill=INK)
    return img


# standard icons (any purpose): rounded square fills the canvas
for size, name in [(192, "icon-192.png"), (512, "icon-512.png")]:
    img = rounded_bg(size, radius_ratio=0.22)
    draw_glyph(img, "文", size, font_ratio=0.56)
    img.save(f"icons/{name}")

# maskable icon: Android may crop to a circle, so keep the glyph inside the
# safe zone (~80% of the canvas) and fill the whole square with the bg color
size = 512
img = Image.new("RGBA", (size, size), ACCENT)
draw_glyph(img, "文", size, font_ratio=0.46)
img.save("icons/icon-maskable-512.png")

print("done")
