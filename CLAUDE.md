# Fincasv2 — web comercial

Landing para vender Fincasv2, un SaaS de gestión agrícola. Este repo es solo la web: no comparte código con la app (Laravel + Filament, en otro repo). Los botones de la web enlazan a la app.

Las líneas con `TODO` las tiene que completar Roberto. Mientras falten, usa marcadores visibles (`[PRECIO]`, `[CAPTURA]`…) y no inventes el dato.

## Producto

- Fincasv2 sirve para llevar el control de una explotación agrícola: registro de fincas, riego, lluvia y tanques de agua.
- Pensada para el pequeño y mediano agricultor, empezando por Canarias.
- Pago anual, en tres planes que solo se diferencian por el número de fincas (hasta 3, hasta 8 y sin límite). Todos incluyen todas las funciones. Se puede probar con una cuenta demo que ya trae datos de ejemplo. No hay plan gratuito con funciones recortadas.
- Los precios viven en `src/data/planes.ts` (provisionales). No los escribas en ningún otro sitio.
- Próximamente: módulos IoT modulares y plug and play (sensores). Preséntalo como hoja de ruta, nunca como algo que ya está disponible.
- Origen: en 2018 Roberto le hizo a su padre una primera app para llevar la cuenta de sus cultivos de papas y uva en Vilaflor (Tenerife). Fincasv2 es la versión profesional de aquella herramienta y hoy la usa su familia. Es una herramienta nacida en una finca real, y esa es la mayor diferencia frente a la competencia. TODO: confirmar si se puede contar en la web y con cuánto detalle.

## Quién entra en la web

1. El agricultor que, desde casa, está decidiendo si contratarla. Tiene que entender en pocos segundos qué hace, cuánto cuesta y cómo probarla.
2. Empresas, cooperativas o entidades que quieran subvencionar o apoyar el proyecto y vienen a ver qué es. Necesitan seriedad, visión y una vía de contacto.

Una vez contratada la app, el cliente ya no vuelve a la web: entra directamente en la app.

## Stack y despliegue

- Astro (salida estática) + React solo en las islas que lo necesiten + Tailwind.
- Despliegue en un Worker de Cloudflare con archivos estáticos (fincasv2.com): sin backend, sin SSR y ningún archivo de más de 25 MB.
- Formulario de contacto con Web3Forms (servicio externo, sin servidor propio): HTML puro que envía a `https://api.web3forms.com/submit`. La clave pública va en `PUBLIC_WEB3FORMS_KEY` (ver `.env.example`). Web3Forms es encargado del tratamiento y debe aparecer en la política de privacidad.
- Analítica: Cloudflare Web Analytics, sin cookies y sin banner.

## Dirección visual

Negro y verde, pero sin caer en la plantilla de "verde esmeralda sobre negro". El concepto es **tierra + dato**: la tierra volcánica de las fincas y la precisión de los registros. El logo, con una hoja sobre surcos de cultivo, marca el camino: los surcos pueden convertirse en las líneas de los gráficos.

Paleta (tokens de Tailwind v4):

```css
@theme {
  --color-suelo: #0b0d0b;       /* fondo principal: negro volcánico, no #000 */
  --color-basalto: #141814;     /* superficies y tarjetas */
  --color-ceniza: #252b26;      /* bordes y separadores */
  --color-hueso: #ece7dc;       /* texto principal (15,8:1 sobre suelo) */
  --color-liquen: #9da39b;      /* texto secundario (7,6:1) */
  --color-brote: #10b981;       /* verde de marca: CTA, cifras, acentos (7,7:1) */
  --color-brote-claro: #6ee7b7; /* hover y brillos */
  --color-monte: #0d3b2c;       /* verde profundo para bloques grandes y degradados */
  --color-picon: #c4652f;       /* acento tierra: solo detalles puntuales o texto grande */
}
```

- Los botones verdes llevan texto oscuro (`suelo` sobre `brote`, 7,7:1). El blanco sobre `brote` no llega al contraste mínimo.
- El verde es acento, no relleno: una web casi negra con el verde en los puntos que importan.
- Logo en `public/brand/`. Sobre fondo oscuro, usa `fincasv2-logo-currentcolor.svg` con el color `brote`.

Tipografía, autoalojada con Fontsource y solo con los pesos y subconjuntos que se usen:
- Titulares: Fraunces, una serif variable con un aire orgánico y de tierra.
- Texto e interfaz: Geist.
- Cifras y datos (litros, mm de lluvia, hectáreas): Geist Mono.

## Lo que hace que parezca hecha por IA (evitar)

- Inter, Poppins o Roboto. Degradados morados o azules. Glassmorphism por todas partes.
- La rejilla de tres tarjetas con icono, título y dos líneas.
- Textos del tipo "Revoluciona tu…", "Lleva tu X al siguiente nivel" o "Potencia…". Emojis en los titulares. Iconos de chispas.
- Fotos de stock de agricultores sonriendo con una tablet. Paneles de control de mentira con datos inventados.
- Testimonios, cifras de clientes, logos de empresas o premios que no existan. **Nunca se inventa ninguna de estas cosas.**
- Todo centrado y con el mismo ritmo de sección en sección.

## Contenido (orden orientativo)

1. **Hero**: una frase clara sobre qué resuelve, con la app en movimiento (capturas reales o surcos que se transforman en datos). CTA principal "Probar la demo" y secundario "Ver precios".
2. **Origen**: la finca de Vilaflor, 2018, papas y uva. Breve, honesto y con fotos reales si las hay.
3. **Qué hace**: fincas, riego, lluvia y tanques, cada uno con un momento real de la interfaz y no con un icono. Por ejemplo, un tanque que se llena al hacer scroll o un pluviómetro que acumula lluvia.
4. **Hoja de ruta**: los módulos IoT, presentados como lo que viene.
5. **Para entidades**: un bloque dirigido a empresas y cooperativas que quieran apoyar el proyecto, con formulario de contacto.
6. **Precio**: los tres planes anuales y la demo.
7. **Preguntas frecuentes**: pocas y reales (datos, seguridad, qué pasa si dejo de pagar…). TODO: revisar las respuestas.
8. **Pie**: contacto, aviso legal, privacidad y cookies. Son obligatorios en España: LSSI y RGPD.

## Textos

- Español de España con tuteo. En Canarias el plural es "ustedes": nunca uses "vosotros".
- Lenguaje de agricultor, no de startup: "riego", "tanques" (nunca "depósitos": es la palabra canaria sin ser informal), "la finca", sin anglicismos innecesarios.
- Frases cortas y concretas, sin superlativos vacíos.

## Rendimiento (no negociable)

- Lighthouse en móvil: 95 o más en las cuatro categorías. LCP < 2,5 s, CLS ≈ 0.
- Por defecto, cero JavaScript. Las islas de React usan `client:visible` o `client:idle` y nunca `client:load` sin justificarlo.
- Las animaciones usan solo transform y opacity y respetan `prefers-reduced-motion`.
- Las imágenes pasan por `astro:assets` (AVIF/WebP, con tamaños explícitos). Los vídeos van comprimidos (WebM/MP4), sin sonido, con póster y carga diferida.
- El móvil está igual de cuidado que el escritorio: mucha gente abrirá el enlace desde WhatsApp.
- SEO básico: meta, Open Graph con imagen propia, sitemap y schema `SoftwareApplication`.

## Pendiente de Roberto

- Dominio: fincasv2.com (Worker de Cloudflare con archivos estáticos).
- App: https://app.fincasv2.com (el dominio aún no existe). TODO: rutas de registro y de demo.
- TODO: capturas de la app sacadas desde la cuenta demo, nunca con datos reales de la familia.
- TODO: fotos o vídeos reales de la finca hechos con el móvil, si es posible. Valen más que cualquier imagen de stock.
- TODO: confirmar los precios provisionales de `src/data/planes.ts`, email de contacto y datos para el aviso legal.

## Forma de trabajar

- Un cambio, un commit, con un mensaje claro. Roberto revisa cada diff.
- Antes de un cambio grande, explica el plan y espera su visto bueno.
