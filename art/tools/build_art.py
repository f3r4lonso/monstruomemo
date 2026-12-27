"""Genera los WebP del juego a partir de las imágenes originales.

Uso: python art/tools/build_art.py   (requiere Pillow y numpy)
"""

from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SHEETS = ROOT / "art" / "hojas"
SRC = ROOT / "art" / "originales"
OUT = ROOT / "src" / "assets" / "art"

# Orden de lectura de cada hoja: fila de arriba y fila de abajo.
CARDS = {
    "hoja-1-final": "vampire ghost werewolf enchanted-stake glowing-cross silver-bullet",
    "hoja-2": "mummy witch skeleton magic-scissors hourglass bouncy-bone",
    "hoja-3": "dragon goblin slime mirror-shield bell enchanted-salt",
    "hoja-4": "fire-pyroid water-jellyfish ice-yeti water-laser ice-laser heat-laser",
    "hoja-5": "lightning-spark rock-golem wind-whirl earth-laser wind-laser gravity-laser",
    "hoja-6-final": "shadow-specter light-star gravity-titan light-laser shadow-laser antigravity-laser",
    "hoja-7": "pharaoh-mummy guardian-dragon asteroid-golem "
    "magic-scissors-pharaoh mirror-shield-guardian wind-laser-asteroid",
    "hoja-8-final": "nebula-titan antigravity-laser-nebula potion seer energy-shield satellite",
    "hoja-9": "abracadabra back-earth back-space back-super win lose",
    "hoja-minotauro-medusa-kraken.jpeg": "minotaur medusa kraken labyrinth petrifying-mirror enchanted-anchor",
}

ICONS = (
    "heart heart-empty shield pairs menu sound mute restart help close lock check"
).split()
MEDALS = "level-1 level-2 level-3 level-4 level-5 level-6 level-super locked done".split()
EFFECTS = "hit double-hit heal block match spell".split()


def spans(mask_1d, minimum):
    """Tramos consecutivos verdaderos de al menos `minimum` píxeles."""
    found, start = [], None
    for i, on in enumerate(list(mask_1d) + [False]):
        if on and start is None:
            start = i
        elif not on and start is not None:
            if i - start >= minimum:
                found.append((start, i))
            start = None
    return found


def card_boxes(img):
    """Localiza las 6 cartas separadas por calles blancas."""
    rgb = np.asarray(img).astype(int)
    ink = (rgb.min(axis=2) < 215)
    rows = spans(ink.mean(axis=1) > 0.3, img.height // 5)
    assert len(rows) == 2, f"filas detectadas: {rows}"
    boxes = []
    for top, bottom in rows:
        cols = spans(ink[top:bottom].mean(axis=0) > 0.5, img.width // 6)
        assert len(cols) == 3, f"columnas detectadas: {cols}"
        boxes += [(left, top, right, bottom) for left, right in cols]
    return boxes


def key_magenta(img):
    """Convierte el fondo magenta en transparencia y limpia el borde teñido."""
    rgb = np.asarray(img.convert("RGB")).astype(float)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    magenta = np.clip((np.minimum(r, b) - g - 70) / 110, 0, 1)
    magenta[(r < 190) | (b < 190)] *= 0.35
    alpha = 1 - magenta
    alpha[alpha < 0.15] = 0
    spill = (alpha > 0) & (np.minimum(r, b) - g > 90) & (r > 180) & (b > 180)
    out = rgb.copy()
    out[..., 0][spill] = g[spill] + 60
    out[..., 2][spill] = g[spill] + 90
    data = np.dstack([np.clip(out, 0, 255), alpha * 255]).astype(np.uint8)
    return Image.fromarray(data, "RGBA")


def grid_cut(path, cols, rows, names, size, folder):
    img = key_magenta(Image.open(path))
    cw, ch = img.width / cols, img.height / rows
    for i, name in enumerate(names):
        x, y = (i % cols) * cw, (i // cols) * ch
        cell = img.crop((round(x), round(y), round(x + cw), round(y + ch)))
        box = cell.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
        piece = cell.crop(box)
        side = max(piece.size)
        square = Image.new("RGBA", (side, side))
        square.paste(piece, ((side - piece.width) // 2, (side - piece.height) // 2))
        save(square.resize((size, size), Image.LANCZOS), folder / f"{name}.webp")


def fade_edges(path):
    data = np.asarray(Image.open(path).convert("RGBA")).astype(float)
    y, x = np.mgrid[-1:1:data.shape[0] * 1j, -1:1:data.shape[1] * 1j]
    data[..., 3] *= np.clip((1 - np.hypot(x, y)) / 0.35, 0, 1)
    save(Image.fromarray(data.astype(np.uint8), "RGBA"), path)


def save(img, path, quality=82):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "WEBP", quality=quality, method=4)


def main():
    for sheet, names in CARDS.items():
        img = Image.open(SHEETS / (sheet if Path(sheet).suffix else f"{sheet}.png")).convert("RGB")
        for name, box in zip(names.split(), card_boxes(img), strict=True):
            card = img.crop(box).resize((320, 320), Image.LANCZOS)
            save(card, OUT / "cards" / f"{name}.webp")

    dog = Image.open(SRC / "bone-dog-final.png").resize((320, 320), Image.LANCZOS)
    save(dog, OUT / "cards" / "bone-dog.webp")
    grid_cut(SRC / "iconos.png", 4, 3, ICONS, 128, OUT / "ui")
    grid_cut(SRC / "medallones.png", 3, 3, MEDALS, 192, OUT / "ui")
    grid_cut(SRC / "efectos.png", 3, 2, EFFECTS, 320, OUT / "fx")
    fade_edges(OUT / "fx" / "block.webp")

    frames = key_magenta(Image.open(SRC / "marcos.png"))
    half = frames.width // 2
    for i, name in enumerate(["frame-gold", "frame-violet", "panel-violet", "panel-navy"]):
        x, y = (i % 2) * half, (i // 2) * half
        cell = frames.crop((x, y, x + half, y + half))
        cell = cell.crop(cell.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox())
        save(cell.resize((cell.width // 2, cell.height // 2), Image.NEAREST), OUT / "ui" / f"{name}.webp", 90)

    logo = key_magenta(Image.open(SRC / "logo.png"))
    logo = logo.crop(logo.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox())
    save(logo.resize((900, round(900 * logo.height / logo.width)), Image.LANCZOS), OUT / "logo.webp", 90)

    sizes = {
        "portada": (1344, 756),
        "portada-vertical": (756, 1344),
        "mapa-tierra": (800, 600),
        "mapa-espacio": (800, 600),
        "fondo-super": (1280, 720),
        **{f"fondo-{i}": (1280, 720) for i in range(1, 7)},
    }
    for name, size in sizes.items():
        img = Image.open(SRC / f"{name}.png").convert("RGB").resize(size, Image.LANCZOS)
        save(img, OUT / "scenes" / f"{name}.webp", 76)

    icon = Image.open(SRC / "icono.png").convert("RGB")
    for side in (180, 512):
        icon.resize((side, side), Image.LANCZOS).save(OUT / f"icon-{side}.png", optimize=True)
    icon.save(ROOT / "src" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])


if __name__ == "__main__":
    main()
