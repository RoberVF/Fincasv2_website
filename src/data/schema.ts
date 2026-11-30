// Datos estructurados (schema.org) de la portada: SoftwareApplication con
// una oferta por plan con precio, sacadas de src/data/planes.ts. Los planes
// con precio null (por confirmar) no generan oferta: declarar 0,00 € diría
// a los buscadores que es gratis.
import { planes } from './planes';
import { site } from '../config/site';

export function softwareApplication(url: URL, imagen: URL) {
  const offers = planes
    .filter((p): p is typeof p & { precioAnual: number } => p.precioAnual !== null)
    .map((p) => ({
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
    }));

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
    ...(offers.length > 0 && { offers }),
  };
}
