"""Fija Fraunces en peso 400 para aligerar las fuentes del titular (LCP).

Uso (desde la raíz del proyecto):  python scripts/fuentes/instanciar.py

La web solo usa Fraunces a 400 (titulares). El archivo variable de
Fontsource trae pesos de 100 a 900; fijando el peso y conservando el eje
óptico (opsz, que afina los titulares grandes) cada archivo baja a la mitad:
normal 65 → 33 KB, cursiva 79 → 41 KB.

Si algún día se usa otro peso de Fraunces, añadirlo aquí (p. ej. un rango
{"wght": (400, 600)}) y volver a generar.

Necesita fontTools y brotli:  pip install fonttools brotli
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

RAIZ = Path(__file__).resolve().parents[2]
ORIGEN = RAIZ / "node_modules" / "@fontsource-variable" / "fraunces" / "files"
DESTINO = RAIZ / "src" / "assets" / "fonts"
DESTINO.mkdir(parents=True, exist_ok=True)

for estilo in ("normal", "italic"):
    fuente = TTFont(ORIGEN / f"fraunces-latin-opsz-{estilo}.woff2")
    instancia = instancer.instantiateVariableFont(fuente, {"wght": 400})
    instancia.flavor = "woff2"
    salida = DESTINO / f"fraunces-latin-400-opsz-{estilo}.woff2"
    instancia.save(salida)
    print(salida.relative_to(RAIZ), salida.stat().st_size // 1024, "KB")
