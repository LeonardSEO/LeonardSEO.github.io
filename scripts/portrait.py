"""Draws public/assets/portrait.svg from the portrait photo. Needs Pillow.

Every glyph gets its own x position, so the characters line up with the photo
underneath whichever monospace font the visitor has.
"""
from html import escape
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent / 'public/assets'
COLS, ROWS, CW, CH = 88, 53, 10, 16.6
RAMP = ' .:;irsXA253hMHGS#9B&@'
BANDS = [('.:;', '#565f89'), ('irs', '#7aa2f7'), ('XA25', '#bb9af7'), ('3hMH', '#7dcfff'), ('GS#9B&@', '#c0caf5')]

img = ImageOps.autocontrast(Image.open(root / 'leonard-van-hemert.jpg').convert('L'), cutoff=1).resize((COLS, ROWS), Image.LANCZOS)
px = img.load()
grid = [[RAMP[min(len(RAMP) - 1, int((px[c, r] / 255) ** 1.15 * len(RAMP)))] for c in range(COLS)] for r in range(ROWS)]
out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 880"><rect width="880" height="880" fill="#16161e"/>']
for chars, fill in BANDS:
    out.append(f'<g fill="{fill}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" font-size="16">')
    for r, row in enumerate(grid):
        hits = [(c, ch) for c, ch in enumerate(row) if ch in chars]
        if hits:
            out.append(f'<text y="{(r + 0.8) * CH:.0f}" x="{" ".join(str(c * CW) for c, _ in hits)}">{escape("".join(ch for _, ch in hits))}</text>')
    out.append('</g>')
out.append('</svg>')
(root / 'portrait.svg').write_text(''.join(out))
