"""Regenerate the original 1200 x 630 social card. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SCALE = 2
image = Image.new('RGB', (1200 * SCALE, 630 * SCALE), 'white')
draw = ImageDraw.Draw(image)
INK, MUTED, LINE = '#202521', '#566158', '#e3e7e2'


def font(size, serif=False, italic=False):
    name = 'georgiai.ttf' if italic else ('georgia.ttf' if serif else 'segoeui.ttf')
    windows = Path('C:/Windows/Fonts') / name
    linux = Path('/usr/share/fonts/truetype/dejavu') / ('DejaVuSerif.ttf' if serif else 'DejaVuSans.ttf')
    for path in [windows, linux]:
        if path.exists():
            return ImageFont.truetype(str(path), size * SCALE)
    return ImageFont.load_default(size=size * SCALE)


def box(coords, color, outline=None, width=1):
    draw.rectangle(tuple(int(v * SCALE) for v in coords), fill=color, outline=outline, width=width * SCALE)


def text(x, y, value, size, color=INK, serif=False, italic=False, anchor=None):
    draw.text((x * SCALE, y * SCALE), value, font=font(size, serif, italic), fill=color, anchor=anchor)


def line(coords, color=LINE, width=1):
    draw.line(tuple(int(v * SCALE) for v in coords), fill=color, width=width * SCALE)


box((0, 0, 1200, 630), 'white')
box((62, 42, 99, 79), 'white', INK)
text(68, 46, 'HS', 23, serif=True)
text(115, 48, 'INTERESTS & EXPERIENCE', 16, MUTED)
text(1138, 52, 'HANSOO SEO', 14, MUTED, anchor='ra')
line((62, 100, 1138, 100))
text(60, 119, 'Hansoo', 113, serif=True)
text(60, 237, 'Seo.', 113, '#385a45', serif=True, italic=True)
text(66, 385, 'Intelligent Software', 27)
text(66, 426, 'Sungkyunkwan University', 23, MUTED)

centers = [(825, 232), (1040, 232), (825, 416), (1040, 416)]
labels = [('AI', 'LEARN & ADAPT', '#2e6044'), ('Ideas', 'BUILD & CONNECT', '#315b85'),
          ('Rhythm', 'PLAY & CREATE', '#914c24'), ('Value', 'UNDERSTAND', '#715d30')]
for x, y in centers:
    line((932, 324, x, y), '#c1cbc0', 2)
for (x, y), (label, caption, color) in zip(centers, labels):
    draw.ellipse(((x - 79) * SCALE, (y - 79) * SCALE, (x + 79) * SCALE, (y + 79) * SCALE), fill='#f8faf6', outline=color, width=SCALE)
    text(x, y - 29, label, 33, color, serif=True, anchor='ma')
    text(x, y + 25, caption, 12, MUTED, anchor='ma')
draw.ellipse((899 * SCALE, 291 * SCALE, 965 * SCALE, 357 * SCALE), fill=INK)
text(931, 305, 'HS', 26, 'white', serif=True, anchor='ma')
line((62, 523, 1138, 523))
topics = [('AI & Robotics', '#2e6044'), ('Product Strategy', '#315b85'), ('Music & Drumming', '#914c24'), ('Accounting & Finance', '#715d30')]
x = 68
for label, color in topics:
    draw.ellipse((x * SCALE, 562 * SCALE, (x + 8) * SCALE, 570 * SCALE), fill=color)
    text(x + 19, 548, label, 19, color)
    x += [245, 265, 280, 0][topics.index((label, color))]

image = image.resize((1200, 630), Image.Resampling.LANCZOS)
image.save(ROOT / 'assets' / 'og-image.png', optimize=True)
print('Generated assets/og-image.png (1200 x 630).')
