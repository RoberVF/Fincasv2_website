# Fincasv2 · Web

Web comercial de [Fincasv2](https://dominio.invalid), un SaaS de gestión agrícola para pequeños y medianos agricultores: registro de fincas, riego, lluvia y depósitos de agua.

Este repositorio contiene solo la landing. La aplicación (Laravel + Filament) vive en otro repositorio y no comparte código con este: la web se limita a enlazar a ella.

## Stack

- **Astro** con salida 100 % estática
- **Tailwind CSS v4**, con los tokens de diseño definidos en `src/styles/global.css` (`@theme`)
- **React**, disponible para islas puntuales (ahora mismo la página no carga JavaScript de React)
- Fuentes autoalojadas con Fontsource: Fraunces, Geist y Geist Mono (solo el subconjunto latino)
- Despliegue en **Cloudflare Pages**

## Desarrollo

Requisitos: Node.js en su versión LTS actual.

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # genera la web estática en dist/
npm run preview   # sirve dist/ en local para revisarla antes de desplegar
```

Para probarla en el móvil, conectado a la misma wifi:

```bash
npm run dev -- --host
```

### Variables de entorno

Copia `.env.example` a `.env` y rellena:

| Variable | Para qué sirve |
| --- | --- |
| `PUBLIC_WEB3FORMS_KEY` | Clave de acceso de Web3Forms para el formulario de entidades. Es pública por diseño. |

En Cloudflare Pages, la misma variable se configura en *Settings → Variables and Secrets*.

## Dónde se cambia cada cosa

| Qué | Dónde |
| --- | --- |
| Precios y planes | `src/data/planes.ts` |
| Datos del sitio (titular, domicilio, contacto) | `site.ts` |
| Colores, tipografías y curvas de animación | `src/styles/global.css` |
| Logo y marca | `public/brand/` |
| Fotos de la finca | `src/assets/fotos/` (sin metadatos EXIF ni GPS) |
| Imagen de Open Graph | `python scripts/og/render.py` regenera `public/og.png` |

## Despliegue

Cloudflare Pages, conectado a este repositorio:

- Comando de build: `npm run build`
- Directorio de salida: `dist`
- Cada push a la rama principal publica una nueva versión.

Antes de publicar con el dominio definitivo, revisa `PENDIENTE_ANTES_DE_PUBLICAR.md`: ahí están los marcadores que quedan en la web (`[TELÉFONO]`, `[DOMICILIO]`, `[NIF]`…), la revisión legal y la activación de la analítica.

## Criterios del proyecto

El brief completo está en `CLAUDE.md`. En resumen:

- **Rendimiento:** Lighthouse en móvil, 95 o más en las cuatro categorías. Cero JavaScript por defecto, y las animaciones solo con `transform` y `opacity`, respetando `prefers-reduced-motion`.
- **Contenido real:** nada de testimonios, cifras ni logos inventados. Lo que no está confirmado lleva un marcador visible.
- **Textos:** español de España, con tuteo y lenguaje de agricultor.
- **Commits:** un cambio por commit, con un mensaje claro.

## Licencia

Repositorio privado. © Roberto Morales Fumero. Todos los derechos reservados.
