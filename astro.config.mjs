// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Fuentes autoalojadas desde Fontsource, solo el subconjunto latino.
// Astro genera los @font-face, la precarga y una fuente de respaldo con
// métricas ajustadas (size-adjust, ascent/descent-override) para que el
// cambio de fuente no mueva el diseño (CLS ≈ 0).
const fontsource = (pkg, file) => `./node_modules/@fontsource-variable/${pkg}/files/${file}`;

// https://astro.build/config
export default defineConfig({
  // TODO(Roberto): dominio real. «https://[DOMINIO]» no es una URL válida
  // (los corchetes se reservan para IPv6) y rompe el build; el TLD .invalid
  // está reservado (RFC 2606) y nunca existirá, así que no puede publicarse
  // por error sin que se note.
  site: 'https://dominio.invalid',
  integrations: [
    react(),
    // /gracias lleva noindex: fuera del sitemap.
    sitemap({ filter: (page) => !page.includes('/gracias') }),
  ],

  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      fallbacks: ['Georgia', 'serif'],
      // Fraunces fijada en peso 400 (el único que se usa) con el eje óptico:
      // la mitad de peso para el titular. Se genera con
      // python scripts/fuentes/instanciar.py.
      options: {
        variants: [
          { src: ['./src/assets/fonts/fraunces-latin-400-opsz-normal.woff2'], weight: '400', style: 'normal' },
          { src: ['./src/assets/fonts/fraunces-latin-400-opsz-italic.woff2'], weight: '400', style: 'italic' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist',
      cssVariable: '--font-geist',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { src: [fontsource('geist', 'geist-latin-wght-normal.woff2')], weight: '100 900', style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      fallbacks: ['Courier New', 'monospace'],
      options: {
        variants: [
          { src: [fontsource('geist-mono', 'geist-mono-latin-wght-normal.woff2')], weight: '100 900', style: 'normal' },
        ],
      },
    },
  ],

  // El CSS (unos 9 KB) va dentro del HTML: sin hojas que bloqueen el
  // renderizado, el titular (LCP) se pinta antes en móvil.
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
