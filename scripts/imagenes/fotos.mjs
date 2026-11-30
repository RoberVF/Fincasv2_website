// Prepara las fotos de la finca para la web, con sharp.
//
// Uso (desde la raíz del proyecto):  node scripts/imagenes/fotos.mjs
//
// 1. Sanea los originales de src/assets/fotos/: si alguno trae metadatos
//    (EXIF, GPS, XMP, ICC…) o pasa de 2400 px de lado largo, se reescribe
//    sin metadatos y reducido. Los que ya están limpios no se tocan, para no
//    recomprimir sin motivo.
// 2. Aplica a todas la misma corrección suave, una sola vez y siempre desde
//    el original (nunca sobre una foto ya corregida): saturación algo más
//    baja y un punto más cálidas, para que encajen con la paleta tierra.
// 3. Recorta y guarda el resultado en src/assets/fotos/web/, que es lo que
//    usa la web. Ahí no hay metadatos: sharp no los copia si no se le pide.

import { readdir, rename } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAIZ = path.resolve(import.meta.dirname, '..', '..');
const FOTOS = path.join(RAIZ, 'src', 'assets', 'fotos');
const WEB = path.join(FOTOS, 'web');
const LADO_MAXIMO = 2400;

// Corrección común: −12 % de saturación y un punto más cálida (algo más de
// rojo y menos de azul). Suave a propósito.
const corregir = (img) =>
  img.modulate({ saturation: 0.88 }).recomb([
    [1.03, 0, 0],
    [0, 1, 0],
    [0, 0, 0.94],
  ]);

// Recortes en píxeles del original { left, top, width, height }.
const SALIDAS = [
  // Banda de la viña (entre Origen y Qué hace). Hileras en diagonal, sin la
  // torre eléctrica de la izquierda.
  { origen: 'finca-desde-arriba.jpg', destino: 'vinedo-escritorio.jpg', recorte: { left: 330, top: 940, width: 1206, height: 402 } },
  { origen: 'finca-desde-arriba.jpg', destino: 'vinedo-movil.jpg', recorte: { left: 400, top: 900, width: 800, height: 600 } },
  // Racimos (Origen), en 3:4 centrados en las uvas.
  { origen: 'racimo-uva-negra.jpg', destino: 'racimo-uva-negra.jpg', recorte: { left: 0, top: 150, width: 624, height: 832 } },
  { origen: 'racimo-uva-blanca.jpg', destino: 'racimo-uva-blanca.jpg', recorte: { left: 0, top: 300, width: 624, height: 832 } },
];

// 1. Sanear originales.
for (const nombre of (await readdir(FOTOS)).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f))) {
  const ruta = path.join(FOTOS, nombre);
  const meta = await sharp(ruta).metadata();
  const sucio = Boolean(meta.exif || meta.icc || meta.xmp || meta.iptc);
  const grande = Math.max(meta.width ?? 0, meta.height ?? 0) > LADO_MAXIMO;
  if (!sucio && !grande) {
    console.log(`limpio     ${nombre} (${meta.width}×${meta.height})`);
    continue;
  }
  const temporal = `${ruta}.tmp`;
  await sharp(ruta)
    .rotate() // aplica la orientación EXIF antes de quitarla
    .resize({ width: LADO_MAXIMO, height: LADO_MAXIMO, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(temporal);
  await rename(temporal, ruta);
  console.log(`saneado    ${nombre}${sucio ? ' (sin metadatos)' : ''}${grande ? ` (≤ ${LADO_MAXIMO} px)` : ''}`);
}

// 2 y 3. Corregir y recortar.
for (const { origen, destino, recorte } of SALIDAS) {
  await corregir(sharp(path.join(FOTOS, origen)).extract(recorte))
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(WEB, destino));
  console.log(`web        ${destino} (${recorte.width}×${recorte.height})`);
}
