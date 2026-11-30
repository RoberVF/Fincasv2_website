// Geometría del hero «del surco al dato».
//
// Un campo de surcos curvos (como los del logo: planos a la izquierda y
// cayendo hacia la derecha, como una ladera) y su versión «medida»: los
// mismos surcos muestreados como líneas de gráfico, con puntos y barras
// de lluvia. Es decorativo: no lleva ejes, cifras ni datos.
//
// Se genera en el build con una semilla fija, así que el SVG es siempre
// el mismo y no hace falta JavaScript en el navegador.

export const VIEW_W = 1600;
export const VIEW_H = 900;

const FURROWS = 15;
const SAMPLES = 30; // puntos de «medición» por surco

// Generador pseudoaleatorio con semilla (mulberry32).
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t >>> 0) / 4294967296);
  };
}

const r = (n: number) => Math.round(n * 10) / 10;

interface Furrow {
  t: number; // 0 = horizonte, 1 = primer plano
  y: (x: number) => number;
}

function furrows(): Furrow[] {
  return Array.from({ length: FURROWS }, (_, i) => {
    const t = i / (FURROWS - 1);
    const base = 60 + 700 * t ** 1.6; // más juntos cerca del horizonte
    const drop = 30 + 330 * t; // los cercanos caen más hacia la derecha
    const amp = 2 + 7 * t;
    const phase = i * 1.7;
    return {
      t,
      y: (x: number) => {
        const u = x / VIEW_W;
        // Fuera del lienzo (x < 0) la caída es 0: una potencia fraccionaria de
        // un número negativo daría NaN.
        return base + drop * Math.max(u, 0) ** 2.2 + amp * Math.sin(u * 7 + phase);
      },
    };
  });
}

function curvePath(f: Furrow) {
  const pts: string[] = [];
  for (let x = -40; x <= VIEW_W + 40; x += 40) pts.push(`${r(x)} ${r(f.y(x))}`);
  return `M${pts.join('L')}`;
}

export interface Line {
  d: string;
  t: number;
}

export interface DataLine extends Line {
  points: { x: number; y: number }[];
  highlight: boolean;
}

export interface Bar {
  x: number;
  y: number;
  h: number;
}

export function buildField() {
  const rand = rng(2018);
  const fs = furrows();
  const step = VIEW_W / SAMPLES;

  // Capa «tierra»: curvas suaves.
  const earth: Line[] = fs.map((f) => ({ d: curvePath(f), t: f.t }));

  // Capa «dato»: el mismo surco medido punto a punto, con algo de ruido.
  const highlighted = new Set([7, 11]);
  const data: DataLine[] = fs.map((f, i) => {
    const points = Array.from({ length: SAMPLES + 3 }, (_, k) => {
      const x = -step + k * step;
      const jitter = (rand() - 0.5) * (4 + 26 * f.t);
      return { x: r(x), y: r(f.y(x) + jitter) };
    });
    return {
      d: `M${points.map((p) => `${p.x} ${p.y}`).join('L')}`,
      points,
      t: f.t,
      highlight: highlighted.has(i),
    };
  });

  // Barras de lluvia que crecen desde un surco cercano.
  const rainFurrow = fs[12];
  const bars: Bar[] = [];
  for (let k = 0; k < SAMPLES; k++) {
    const x = k * step + step / 2;
    const wet = rand();
    if (wet < 0.25) continue; // días sin lluvia
    bars.push({ x: r(x), y: r(rainFurrow.y(x)), h: r(12 + wet ** 2.4 * 120) });
  }

  // Líneas verticales de referencia (rejilla del gráfico).
  const grid = Array.from({ length: Math.floor(SAMPLES / 3) }, (_, k) => r((k + 1) * step * 3));

  return { earth, data, bars, grid };
}
