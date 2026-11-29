"""Gera o logotipo da Ofício Hospitality (proposta A: wordmark clássico) em contornos SVG.

«Ofício» em Cormorant Garamond 600, com «HOSPITALITY» em Instrument Sans 600 espaçado por baixo.
Saída:
  brand/oficio-logo-{tinta,branco,dourado}.svg   logotipo completo
  brand/oficio-icone.svg                      ícone (O branco sobre quadrado escuro)
  src/assets/img/favicon.svg                  ícone do separador do browser

Uso (requer fonttools e brotli):  python scripts/logo.py
Depois: node scripts/brand-png.cjs  (gera as versões PNG)
"""
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / 'src/assets/fonts'
BRAND = ROOT / 'brand'

INK, WHITE, GOLD = '#15171C', '#F5F4EF', '#7E5F1E'

SERIF_SIZE = 56          # «Ofício»
CAPS_SIZE = 12           # «HOSPITALITY»
CAPS_TRACKING = 0.42     # espaçamento entre letras, em em
GAP = 14                 # da linha de base de «Ofício» ao topo das maiúsculas
PAD = 4                  # margem à volta do desenho


def load(name, wght):
    font = TTFont(FONTS / name)
    return instancer.instantiateVariableFont(font, {'wght': wght})


def text_paths(font, text, size, tracking=0.0):
    """Devolve (lista de (glifo, x), largura) para um texto numa linha, em px."""
    cmap = font.getBestCmap()
    hmtx = font['hmtx']
    scale = size / font['head'].unitsPerEm
    x, glyphs = 0.0, []
    for i, ch in enumerate(text):
        g = cmap[ord(ch)]
        glyphs.append((g, x))
        x += hmtx[g][0] * scale
        if i < len(text) - 1:
            x += tracking * size
    return glyphs, x, scale


def draw(font, glyphs, scale, dx, baseline):
    gs = font.getGlyphSet()
    out = []
    for g, x in glyphs:
        pen = SVGPathPen(gs)
        # Fonte: y para cima. SVG: y para baixo. Escala e inverte.
        gs[g].draw(TransformPen(pen, (scale, 0, 0, -scale, dx + x, baseline)))
        d = pen.getCommands()
        if d:
            out.append(d)
    return ' '.join(out)


def bounds(font, glyphs, scale, dx, baseline):
    gs = font.getGlyphSet()
    pen = BoundsPen(gs)
    for g, x in glyphs:
        gs[g].draw(TransformPen(pen, (scale, 0, 0, -scale, dx + x, baseline)))
    return pen.bounds


def build_logo():
    serif = load('cormorant-garamond-latin-wght-normal.woff2', 600)
    sans = load('instrument-sans-latin-wght-normal.woff2', 600)

    s_glyphs, s_w, s_scale = text_paths(serif, 'Ofício', SERIF_SIZE)
    c_glyphs, c_w, c_scale = text_paths(sans, 'HOSPITALITY', CAPS_SIZE, CAPS_TRACKING)

    width = max(s_w, c_w)
    baseline = 100.0  # provisório; recentrado abaixo
    cap_h = sans['OS/2'].sCapHeight * c_scale
    caps_baseline = baseline + GAP + cap_h

    s_d = draw(serif, s_glyphs, s_scale, (width - s_w) / 2, baseline)
    c_d = draw(sans, c_glyphs, c_scale, (width - c_w) / 2, caps_baseline)

    b1 = bounds(serif, s_glyphs, s_scale, (width - s_w) / 2, baseline)
    b2 = bounds(sans, c_glyphs, c_scale, (width - c_w) / 2, caps_baseline)
    x0, y0 = min(b1[0], b2[0]) - PAD, min(b1[1], b2[1]) - PAD
    x1, y1 = max(b1[2], b2[2]) + PAD, max(b1[3], b2[3]) + PAD
    vb = f'{x0:.2f} {y0:.2f} {x1 - x0:.2f} {y1 - y0:.2f}'

    BRAND.mkdir(exist_ok=True)
    for name, color in (('tinta', INK), ('branco', WHITE), ('dourado', GOLD)):
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" '
               f'width="{x1 - x0:.0f}" height="{y1 - y0:.0f}" role="img" aria-label="Ofício Hospitality">'
               f'<title>Ofício Hospitality</title>'
               f'<g fill="{color}"><path d="{s_d}"/><path d="{c_d}"/></g></svg>\n')
        (BRAND / f'oficio-logo-{name}.svg').write_text(svg)

    # Ícone: «O» centrado num quadrado escuro.
    o_glyphs, o_w, o_scale = text_paths(serif, 'O', 62)
    ob = bounds(serif, o_glyphs, o_scale, 0, 0)
    ow, oh = ob[2] - ob[0], ob[3] - ob[1]
    dx, base = (64 - ow) / 2 - ob[0], (64 - oh) / 2 - ob[1]
    o_d = draw(serif, o_glyphs, o_scale, dx, base)
    icon = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Ofício Hospitality">'
            f'<rect width="64" height="64" fill="{INK}"/><path fill="{WHITE}" d="{o_d}"/></svg>\n')
    (BRAND / 'oficio-icone.svg').write_text(icon)
    (ROOT / 'src/assets/img/favicon.svg').write_text(icon)
    print('Logotipo gerado em', BRAND)


if __name__ == '__main__':
    build_logo()
