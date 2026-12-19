"""Genera src/assets/ola.svg: La Gran Ola de Hokusai tramada en braille.

Solo el dibujo, sin textos: el hero pone el nombre y el crédito en HTML.
Cada carácter braille es una rejilla de 2x4 puntos; la imagen se trama con
Floyd-Steinberg. La espuma queda iluminada y el cielo se va a negro.

    pip install pillow
    python3 scripts/ola.py
"""

from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "source" / "great-wave.jpg"
OUT = ROOT / "src" / "assets" / "ola.svg"

INK = "#e8e2d4"
PAPER = "#0a0a0b"  # mismo color que el fondo de la página
FONT, CW, LH = 9, 5.0, 8.0
COLS, ROWS = 134, 48
W, H = COLS * CW, ROWS * LH


def clamp(v):
    return max(0.0, min(1.0, v))


def tone(rgb):
    """Espuma blanca = 1, azul = tono medio, cielo y barcas (cálidos) = 0."""
    r, g, b = (v / 255 for v in rgb)
    light = (r + g + b) / 3
    warm = r - b
    foam = clamp((light - 0.62) / 0.28) * clamp(1 - max(0.0, warm - 0.01) / 0.06)
    blue = clamp((b - r) / 0.28) * clamp((light - 0.12) / 0.3) * 0.34
    return clamp(foam + blue)


img = Image.open(SRC).convert("RGB")
w, h = img.size
crop = img.crop((0, int(h * 0.02), w, int(h * 0.98)))
dots_w, dots_h = COLS * 2, ROWS * 4
small = crop.resize((dots_w, dots_h), Image.LANCZOS).filter(
    ImageFilter.UnsharpMask(radius=1.2, percent=120, threshold=2))
vals = [[tone(small.getpixel((x, y))) for x in range(dots_w)] for y in range(dots_h)]

dots = [[False] * dots_w for _ in range(dots_h)]
for y in range(dots_h):
    for x in range(dots_w):
        old = vals[y][x]
        on = old > 0.5
        dots[y][x] = on
        err = old - (1.0 if on else 0.0)
        for dx, dy, k in ((1, 0, 7), (-1, 1, 3), (0, 1, 5), (1, 1, 1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < dots_w and ny < dots_h:
                vals[ny][nx] += err * k / 16

BITS = ((0, 0, 0x01), (0, 1, 0x02), (0, 2, 0x04), (1, 0, 0x08),
        (1, 1, 0x10), (1, 2, 0x20), (0, 3, 0x40), (1, 3, 0x80))
lines = []
for cy in range(ROWS):
    row = []
    for cx in range(COLS):
        code = 0
        for dx, dy, bit in BITS:
            if dots[cy * 4 + dy][cx * 2 + dx]:
                code |= bit
        row.append(chr(0x2800 + code))
    y = (cy + 1) * LH - 1.5
    lines.append(f'<text y="{y:.1f}" textLength="{W:.0f}" lengthAdjust="spacingAndGlyphs">{"".join(row)}</text>')

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W:.0f}" height="{H:.0f}" viewBox="0 0 {W:.0f} {H:.0f}">
<style>
text{{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,"DejaVu Sans Mono","Segoe UI Symbol",monospace;font-size:{FONT}px;fill:{INK}}}
.curtain{{animation:r 2.4s steps({ROWS},end) both}}
@keyframes r{{from{{transform:translateY(0)}}to{{transform:translateY({H:.0f}px)}}}}
.scan{{animation:s 7s linear infinite}}
@keyframes s{{from{{transform:translateY(0)}}to{{transform:translateY({H + 24:.0f}px)}}}}
@media (prefers-reduced-motion:reduce){{.curtain,.scan{{animation:none}}.curtain,.scan{{display:none}}}}
</style>
<linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="{INK}" stop-opacity="0"/>
<stop offset="1" stop-color="{INK}" stop-opacity="0.10"/>
</linearGradient>
{chr(10).join(lines)}
<rect class="curtain" width="{W:.0f}" height="{H:.0f}" fill="{PAPER}"/>
<rect class="scan" y="-24" width="{W:.0f}" height="24" fill="url(#glow)"/>
</svg>
'''

OUT.write_text(svg, encoding="utf-8")
print(f"{OUT}  {len(svg.encode()) / 1024:.0f} KB")
