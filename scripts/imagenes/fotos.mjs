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

import { readdir, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAIZ = path.resolve(import.meta.dirname, '..', '..');
const FOTOS = path.join(RAIZ, 'src', 'assets', 'fotos');
const WEB = path.join(FOTOS, 'web');
const LADO_MAXIMO = 2400;
// Excepción: la foto de la viña puede ir a una banda a todo el ancho en
// escritorio, que necesita al menos 3000 px de ancho (ver Vinedo.astro).
// Con 2400 px de lado largo una foto vertical se quedaría en 1800 de ancho.
const LADO_MAXIMO_POR_FOTO = { 'finca-desde-arriba.jpg': 4096 };

// Corrección común: −12 % de saturación y un punto más cálida (algo más de
// rojo y menos de azul). Suave a propósito.
const corregir = (img) =>
  img.modulate({ saturation: 0.88 }).recomb([
    [1.03, 0, 0],
    [0, 1, 0],
    [0, 0, 0.94],
  ]);

// Recortes. Los de la viña van en proporciones del original (0–1), para
// que sigan valiendo cuando se sustituya la foto por la misma a resolución
// completa. Los racimos, en píxeles.
const SALIDAS = [
  // Banda 3:1 (escritorio, solo cuando la foto tenga resolución suficiente;
  // ver Vinedo.astro). Hileras en diagonal, sin la torre eléctrica.
  { origen: 'finca-desde-arriba.jpg', destino: 'vinedo-banda.jpg', relativo: { left: 0.215, top: 0.459, width: 0.785, height: 0.196 } },
  // Banda 4:3 (móvil). Lo más ancho posible sin la torre: 1206 px reales
  // con la foto actual, suficiente para un móvil de 400 px a 3x.
  { origen: 'finca-desde-arriba.jpg', destino: 'vinedo-movil.jpg', relativo: { left: 0.215, top: 0.342, width: 0.785, height: 0.4414 } },
  // Vertical 4:5 (bloque de escritorio): todo el ancho, quitando cielo.
  { origen: 'finca-desde-arriba.jpg', destino: 'vinedo-vertical.jpg', relativo: { left: 0, top: 0.0625, width: 1, height: 0.9375 } },
  // Racimos (Origen), en 3:4 centrados en las uvas.
  { origen: 'racimo-uva-negra.jpg', destino: 'racimo-uva-negra.jpg', recorte: { left: 0, top: 150, width: 624, height: 832 } },
  { origen: 'racimo-uva-blanca.jpg', destino: 'racimo-uva-blanca.jpg', recorte: { left: 0, top: 300, width: 624, height: 832 } },
];

/** Convierte un recorte relativo en píxeles según el tamaño real de la foto. */
function enPixeles({ left, top, width, height }, ancho, alto) {
  const caja = {
    left: Math.round(left * ancho),
    top: Math.round(top * alto),
    width: Math.round(width * ancho),
    height: Math.round(height * alto),
  };
  caja.width = Math.min(caja.width, ancho - caja.left);
  caja.height = Math.min(caja.height, alto - caja.top);
  return caja;
}

// 1. Sanear originales.
for (const nombre of (await readdir(FOTOS)).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f))) {
  const ruta = path.join(FOTOS, nombre);
  const meta = await sharp(ruta).metadata();
  const sucio = Boolean(meta.exif || meta.icc || meta.xmp || meta.iptc);
  const limite = LADO_MAXIMO_POR_FOTO[nombre] ?? LADO_MAXIMO;
  const grande = Math.max(meta.width ?? 0, meta.height ?? 0) > limite;
  if (!sucio && !grande) {
    console.log(`limpio     ${nombre} (${meta.width}×${meta.height})`);
    continue;
  }
  const temporal = `${ruta}.tmp`;
  await sharp(ruta)
    .rotate() // aplica la orientación EXIF antes de quitarla
    .resize({ width: limite, height: limite, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(temporal);
  await rename(temporal, ruta);
  console.log(`saneado    ${nombre}${sucio ? ' (sin metadatos)' : ''}${grande ? ` (≤ ${limite} px)` : ''}`);
}

// 2 y 3. Corregir y recortar. Se guardan las medidas de los originales
// para que los componentes decidan según la resolución real.
const medidas = {};
for (const { origen, destino, recorte, relativo } of SALIDAS) {
  const ruta = path.join(FOTOS, origen);
  const { width, height } = await sharp(ruta).metadata();
  medidas[origen] = { width, height };
  const caja = recorte ?? enPixeles(relativo, width, height);
  await corregir(sharp(ruta).extract(caja))
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(path.join(WEB, destino));
  console.log(`web        ${destino} (${caja.width}×${caja.height})`);
}

await writeFile(path.join(WEB, 'medidas.json'), `${JSON.stringify(medidas, null, 2)}
`);
console.log('medidas    medidas.json');
