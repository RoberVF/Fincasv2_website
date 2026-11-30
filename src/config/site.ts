// Datos del sitio en un solo sitio. Lo marcado con TODO lo completa Roberto.

export const site = {
  name: 'Fincasv2',
  title: 'Fincasv2 · Gestión de fincas, riego, lluvia y tanques',
  description:
    'Lleva el registro de tus fincas, el riego, la lluvia y los tanques de agua. Hecha en una finca de Tenerife, para el pequeño y mediano agricultor.',
  locale: 'es_ES',
  /**
   * Indexación en buscadores. Mientras sea false, todas las páginas llevan
   * <meta name="robots" content="noindex">. robots.txt no bloquea nada a
   * propósito: si Google no pudiera rastrear las páginas, no vería el
   * noindex. TODO(Roberto): poner a true el día del lanzamiento.
   */
  indexable: false,
} as const;

// Titular de la web (LSSI-CE, art. 10) y responsable del tratamiento (RGPD).
export const titular = {
  nombre: 'Roberto Morales Fumero',
  nif: '[NIF]', // TODO(Roberto): se resolverá al darse de alta.
  email: 'robertomoralesfumero@gmail.com',
  domicilio: '[DOMICILIO]', // TODO(Roberto): obligatorio en el aviso legal.
} as const;

// URL de la app. El dominio aún no existe: existirá cuando salga la app.
// TODO(Roberto): confirmar las rutas de demo y registro.
const APP_URL = 'https://app.fincasv2.com';

/**
 * Si la demo ya existe. Mientras sea false, los botones «Probar la demo» se
 * ven atenuados y no son enlaces (ver EnlaceDemo.astro): no hay ningún enlace
 * a una dirección que no existe. TODO(Roberto): true cuando exista la demo.
 */
export const demoDisponible = false;

export const links = {
  demo: `${APP_URL}/demo`,
  app: APP_URL,
} as const;

// WhatsApp de contratación (formato internacional, sin «+» ni espacios).
export const whatsapp = '34618674030';
/** El mismo número, para mostrarlo. */
export const telefono = '+34 618 67 40 30';

/** Enlace wa.me con un mensaje ya escrito. */
export const enlaceWhatsapp = (mensaje: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const nav = [
  { href: '/#que-hace', label: 'Qué hace' },
  { href: '/#hoja-de-ruta', label: 'Hoja de ruta' },
  { href: '/#precio', label: 'Precio' },
  { href: '/#preguntas', label: 'Preguntas' },
  { href: '/#entidades', label: 'Entidades' },
] as const;
