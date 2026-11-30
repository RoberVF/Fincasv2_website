"""Genera la imagen Open Graph y los favicons a partir de los SVG de marca.

Uso (desde la raíz del proyecto):  python scripts/og/render.py

- public/og.png               1200×630, desde scripts/og/og.html
- public/favicon.svg          logo en verde brote, fondo transparente
- public/favicon.ico          32×32
- public/apple-touch-icon.png 180×180, logo sobre fondo suelo

Necesita Playwright (pip install playwright) y Pillow.
"""
import io
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

RAIZ = Path(__file__).resolve().parents[2]
PUBLIC = RAIZ / "public"
LOGO = (PUBLIC / "brand" / "fincasv2-logo-currentcolor.svg").read_text(encoding="utf-8")
BROTE, SUELO = "#10b981", "#0b0d0b"

# favicon.svg: el logo con el color de marca fijado.
favicon_svg = LOGO.replace('fill="currentColor"', f'fill="{BROTE}"')
(PUBLIC / "favicon.svg").write_text(favicon_svg, encoding="utf-8")


def icono(pagina, lado, fondo, margen):
    """Renderiza el logo centrado en un cuadrado de `lado` px."""
    pagina.set_viewport_size({"width": lado, "height": lado})
    pagina.set_content(
        f"""<body style="margin:0;background:{fondo};width:{lado}px;height:{lado}px;
        display:grid;place-items:center">
        <div style="width:{lado - 2 * margen}px;height:{lado - 2 * margen}px;display:grid;place-items:center">
        {favicon_svg.replace('<svg ', '<svg style="max-width:100%;max-height:100%;height:100%" ')}
        </div></body>"""
    )
    return pagina.screenshot(omit_background=fondo == "transparent")


with sync_playwright() as p:
    navegador = p.chromium.launch()

    og = navegador.new_page(viewport={"width": 1200, "height": 630})
    og.goto((RAIZ / "scripts" / "og" / "og.html").as_uri())
    og.evaluate("document.fonts.ready")
    og.wait_for_timeout(300)
    og.locator(".og").screenshot(path=str(PUBLIC / "og.png"))

    pagina = navegador.new_page()
    png32 = icono(pagina, 32, "transparent", 1)
    Image.open(io.BytesIO(png32)).save(PUBLIC / "favicon.ico", format="ICO", sizes=[(32, 32)])

    png180 = icono(pagina, 180, SUELO, 28)
    (PUBLIC / "apple-touch-icon.png").write_bytes(png180)

    navegador.close()

for nombre in ("og.png", "favicon.svg", "favicon.ico", "apple-touch-icon.png"):
    print(nombre, (PUBLIC / nombre).stat().st_size, "bytes")
