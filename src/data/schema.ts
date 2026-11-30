// Datos estructurados (schema.org) de la portada: SoftwareApplication con
// una oferta por plan, sacadas de src/data/planes.ts.
import { planes } from './planes';
import { site } from '../config/site';

export function softwareApplication(url: URL, imagen: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: site.name,
    description: site.description,
    url: url.href,
    image: imagen.href,
    inLanguage: 'es-ES',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    offers: planes.map((p) => ({
      '@type': 'Offer',
      name: `Plan ${p.nombre}`,
      description: `Todas las funciones, ${p.nombre}. Pago anual.`,
      price: p.precioAnual.toFixed(2),
      priceCurrency: 'EUR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: p.precioAnual.toFixed(2),
        priceCurrency: 'EUR',
        unitText: 'año',
        billingDuration: 'P1Y',
      },
      url: new URL('/#precio', url).href,
    })),
  };
}
