"""Recorta las capturas de la app para la web.

Las fotos de la finca se preparan con scripts/imagenes/fotos.mjs.

Uso (desde la raíz del proyecto):  python scripts/imagenes/recortar.py

Los originales no se tocan:
  src/assets/capturas/{fincas,riego,lluvia,tanques}.png

Genera:
  src/assets/capturas/recortes/<nombre>-escritorio.png  la tabla (cabecera y filas)
  src/assets/capturas/recortes/<nombre>-movil.png       las dos columnas más útiles

Coordenadas en píxeles de los originales (izquierda, arriba, derecha, abajo).
Si se cambian las capturas, revisar estas cajas.
"""
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parents[2]
CAPTURAS = RAIZ / "src" / "assets" / "capturas"
SALIDA = CAPTURAS / "recortes"

# Escritorio: solo la tabla, sin migas, título, buscador ni columna «Editar»
# (además, en «tanques» la cabecera de la app dice «Tanks», en inglés).
# Móvil: dos columnas contiguas que se leen bien a 350 px de ancho.
RECORTES = {
    "fincas": {
        "escritorio": (75, 198, 1300, 550),
        "movil": (75, 198, 600, 550),  # Finca · Cultivo
    },
    "riego": {
        "escritorio": (75, 123, 1290, 470),
        "movil": (470, 123, 1010, 470),  # Fecha · Cantidad
    },
    "lluvia": {
        "escritorio": (75, 198, 1300, 552),
        "movil": (405, 198, 830, 552),  # Zona · Cantidad
    },
    "tanques": {
        "escritorio": (70, 198, 1300, 548),
        "movil": (70, 198, 600, 548),  # Nombre · Cantidad actual (pipas)
    },
}


SALIDA.mkdir(parents=True, exist_ok=True)

for nombre, cajas in RECORTES.items():
    original = Image.open(CAPTURAS / f"{nombre}.png").convert("RGB")
    for variante, caja in cajas.items():
        destino = SALIDA / f"{nombre}-{variante}.png"
        original.crop(caja).save(destino, optimize=True)
        print(destino.relative_to(RAIZ), original.crop(caja).size)
