# Pendiente antes de publicar

Todo lo que falta para que la web pueda salir. Cuando un punto se resuelva, se borra de aquí en el mismo commit.

Para comprobar que no queda ningún marcador visible en la web compilada:

```sh
npm run build
grep -rhoE "\[[A-ZÁÉÍÓÚÑ][^]<\"]{2,}\]" dist --include=*.html | sort -u
grep -r "dominio.invalid" dist
```

## Datos del titular y dominio

- [ ] **Dominio.** `astro.config.mjs` usa `https://dominio.invalid` (se dejó así porque `https://[DOMINIO]` no es una URL válida y rompe el build). De ahí salen el canonical, el sitemap, `robots.txt`, `og:image`, el schema JSON-LD y la redirección del formulario a `/gracias`.
- [ ] **`[NIF]`** y **`[DOMICILIO]`**, en `src/config/site.ts`. Se resolverán al darse de alta. Aparecen en el aviso legal y en la política de privacidad; el domicilio es obligatorio según la LSSI.
- [ ] **URL de la app y de la demo**, en `src/config/site.ts` (ahora `https://app.fincasv2.es/demo`, provisional). La usan los botones «Probar la demo» del hero, la cabecera, el menú móvil y Precio.

## Formulario y servicios

- [ ] **`[WEB3FORMS_KEY]`.** Crear `.env` con `PUBLIC_WEB3FORMS_KEY=…` (ver `.env.example`), o definir la variable en Cloudflare Pages, y enviar un formulario de prueba de principio a fin.
- [ ] **Cloudflare Web Analytics.** Activarlo al desplegar. La página de cookies y la política de privacidad ya dicen que se usa; comprobar después que no instala cookies.

## Precios y planes

- [ ] **Precios provisionales** (49, 99 y 199 €/año) en `src/data/planes.ts`, el único sitio donde se escriben.
- [ ] **IVA.** Confirmar si esos precios lo incluyen. Para particulares, el precio mostrado debe incluirlo.

## Contenido

- [ ] **`[FOTO FINCA]`** en Origen: foto real de la finca de Vilaflor, hecha con el móvil.
- [ ] **`[CAPTURA · Fincas]`, `[CAPTURA · Riego]`, `[CAPTURA · Lluvia]`, `[CAPTURA · Tanques]`** en Qué hace: capturas de la cuenta demo, nunca con datos reales de la familia. Para cada una, indicar la zona útil (prop `foco`) para el recorte en móvil.
- [ ] **Textos de Qué hace** (`src/components/que-hace/QueHace.astro`): revisar que describen lo que la app hace hoy (litros por m² y consulta de lo caído en lluvia, nivel de los tanques, cuándo se riega).
- [ ] **«Se instala en el móvil como una app»** y **«Web, Android, iOS»** en el schema: la PWA tiene que estar lista cuando se publique la web.

## Preguntas frecuentes (`src/data/preguntas.ts`)

- [ ] **`[CONFIRMAR PLAZO]`** en «¿Qué pasa si no renuevo?»: cuánto tiempo se conservan los datos de una cuenta pausada.
- [ ] **`[CONFIRMAR]`** en «¿Puedo cambiar de plan?»: si al subir de plan se paga solo la diferencia.
- [ ] **«Solo tú»** en la pregunta de seguridad: como administrador hay acceso técnico a la base de datos; ajustar el texto para que coincida con la política de privacidad.
- [ ] Revisar el resto de respuestas.

## Textos legales

- [ ] **`[CONDICIONES DE USO DE LA APP]`** en el aviso legal.
- [ ] **`[CONFIRMAR PLAZO]`** de conservación en la política de privacidad.
- [ ] **`[CONFIRMAR ubicación de Web3Forms y garantías de la transferencia]`** en la política de privacidad.
- [ ] **Revisión legal** del aviso legal, la política de privacidad y la de cookies por alguien con conocimientos legales.
- [ ] **Historial de git.** El NIF real estuvo en el commit `78884ba` antes de sustituirse por `[NIF]`. Si el repositorio va a ser público, tenerlo en cuenta.

## Comprobación final

- [ ] Volver a pasar Lighthouse en móvil sobre la web desplegada (objetivo: 95 o más en las cuatro categorías, LCP < 2,5 s, CLS ≈ 0). En local, con el CSS dentro del HTML: rendimiento 98, el resto 100, LCP 2,4 s y CLS 0.
- [ ] Probar el enlace compartido por WhatsApp para ver la imagen Open Graph (`public/og.png`; se regenera con `python scripts/og/render.py`).
