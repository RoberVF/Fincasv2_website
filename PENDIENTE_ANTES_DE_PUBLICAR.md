# Pendiente antes de publicar

Todo lo que falta para que la web pueda salir. Cuando un punto se resuelva, se borra de aquí en el mismo commit.

Para comprobar que no queda ningún marcador visible en la web compilada:

```sh
npm run build
grep -rhoE "\[[A-ZÁÉÍÓÚÑ][^]<\"]{2,}\]" dist --include=*.html | sort -u
```

## Datos del titular y dominio

- [ ] **`[NIF]`** y **`[DOMICILIO]`**, en `src/config/site.ts`. Se resolverán al darse de alta. Aparecen en el aviso legal y en la política de privacidad; el domicilio es obligatorio según la LSSI.
- [ ] **App y demo.** La app irá en `https://app.fincasv2.com` (en `src/config/site.ts`), pero el dominio aún no existe. Cuando exista, confirmar la ruta de la demo (ahora `/demo`) y reactivar los botones «Probar la demo» del hero, la cabecera, el menú móvil y Precio.

## Formulario y servicios

- [ ] **`[WEB3FORMS_KEY]`.** Crear `.env` con `PUBLIC_WEB3FORMS_KEY=…` (ver `.env.example`), o definirla como variable de build del Worker de Cloudflare (se inserta al compilar), y enviar un formulario de prueba de principio a fin.
- [ ] **Cloudflare Web Analytics.** Activarlo al desplegar. La página de cookies y la política de privacidad ya dicen que se usa; comprobar después que no instala cookies.

## Precios y planes

- [ ] **Precios provisionales** (49, 99 y 199 €/año) en `src/data/planes.ts`, el único sitio donde se escriben.
- [ ] **IVA.** Confirmar si esos precios lo incluyen. Para particulares, el precio mostrado debe incluirlo.

## Contenido

- [ ] **«Web, Android, iOS»** en el schema (`src/data/schema.ts`): la PWA tiene que estar lista cuando se publique la web.
- [ ] **Capturas de la app.** Si cambia la interfaz, volver a sacarlas desde la cuenta demo y regenerar los recortes con `python scripts/imagenes/recortar.py` (revisar las cajas de recorte si cambia el tamaño). En la app, la pantalla de tanques sale en inglés («Tanks», «Crear tank»): los recortes la evitan, pero conviene traducirla.

## Preguntas frecuentes (`src/data/preguntas.ts`)

- [ ] **`[CONFIRMAR PLAZO]`** en «¿Qué pasa si no renuevo?»: cuánto tiempo se conservan los datos de una cuenta pausada.
- [ ] **`[CONFIRMAR]`** en «¿Puedo cambiar de plan?»: si al subir de plan se paga solo la diferencia.
- [ ] **«Solo tú»** en la pregunta de seguridad: como administrador hay acceso técnico a la base de datos; ajustar el texto para que coincida con la política de privacidad.
- [ ] Revisar el resto de respuestas.

## Textos legales

- [ ] **`[CONDICIONES DE USO DE LA APP]`** en el aviso legal.
- [ ] **`[CONFIRMAR PLAZO]`** de conservación en la política de privacidad.
- [ ] **Revisión legal** del aviso legal, la política de privacidad y la de cookies por alguien con conocimientos legales.
- [ ] Si la base de datos se migra de Supabase a Laravel Cloud, actualizar la región en la política de privacidad.

## Comprobación final

- [ ] **Indexación.** El día del lanzamiento, poner `indexable: true` en `src/config/site.ts`. Mientras sea `false`, todas las páginas llevan `noindex` (robots.txt no bloquea nada, a propósito: Google tiene que poder rastrear para ver el `noindex`). Con `noindex`, la categoría SEO de Lighthouse baja; es lo esperado.
- [ ] Volver a pasar Lighthouse en móvil sobre la web desplegada (objetivo: 95 o más en las cuatro categorías, LCP < 2,5 s, CLS ≈ 0). En local (CSS dentro del HTML, Fraunces fijada en peso 400, imágenes integradas): rendimiento 99, el resto 100, LCP 2,1 s y CLS 0.
- [ ] Probar el enlace compartido por WhatsApp para ver la imagen Open Graph (`public/og.png`; se regenera con `python scripts/og/render.py`).
