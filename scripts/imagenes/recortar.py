"""Recorta las capturas de la app y la foto de la finca para la web.

Uso (desde la raíz del proyecto):  python scripts/imagenes/recortar.py

Los originales no se tocan:
  src/assets/capturas/{fincas,riego,lluvia,tanques}.png
  src/assets/fotos/finca-vilaflor.jpg

Genera:
  src/assets/capturas/recortes/<nombre>-escritorio.png  la tabla (cabecera y filas)
  src/assets/capturas/recortes/<nombre>-movil.png       las dos columnas más útiles
  src/assets/fotos/finca-vilaflor-4x5.jpg               recorte 4:5, suavizado leve, sin metadatos

Coordenadas en píxeles de los originales (izquierda, arriba, derecha, abajo).
Si se cambian las capturas, revisar estas cajas.
"""
from pathlib import Path

from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parents[2]
CAPTURAS = RAIZ / "src" / "assets" / "capturas"
FOTOS = RAIZ / "src" / "assets" / "fotos"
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

# Foto: 1152×2048 (9:16) → 4:5. Se quita casi todo el cielo y se conserva
# el pinar, el chorro del aspersor, la finca y el muro del primer plano.
FOTO_ANCHO, FOTO_ALTO = 1152, 1440
FOTO_ARRIBA = 560

SALIDA.mkdir(parents=True, exist_ok=True)

for nombre, cajas in RECORTES.items():
    original = Image.open(CAPTURAS / f"{nombre}.png").convert("RGB")
    for variante, caja in cajas.items():
        destino = SALIDA / f"{nombre}-{variante}.png"
        original.crop(caja).save(destino, optimize=True)
        print(destino.relative_to(RAIZ), original.crop(caja).size)

foto = Image.open(FOTOS / "finca-vilaflor.jpg").convert("RGB")
recorte = foto.crop((0, FOTO_ARRIBA, FOTO_ANCHO, FOTO_ARRIBA + FOTO_ALTO))
# Suavizado leve: el agua pulverizada es casi ruido y no se comprime. Con
# esto la versión de 840 px pasa de unos 130 KB a unos 50 KB en AVIF, sin
# diferencia visible al tamaño en que se muestra.
recorte = recorte.filter(ImageFilter.GaussianBlur(radius=1.1))
# Sin exif=…: Pillow no copia metadatos (ni GPS) al guardar.
destino = FOTOS / "finca-vilaflor-4x5.jpg"
recorte.save(destino, quality=90, optimize=True, progressive=True)
print(destino.relative_to(RAIZ), recorte.size)
