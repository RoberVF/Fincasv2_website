// Planes anuales. Solo cambia el número de fincas: todos incluyen todas las
// funciones (fincas, riego, lluvia y tanques).
//
// Este es el único sitio donde se escriben los precios; el resto de la web
// los lee de aquí. Un precio null significa «por confirmar»: la web no
// muestra cifra (nunca «0 €») y el schema no incluye oferta para ese plan.
// TODO(Roberto): poner los precios de lanzamiento.

export interface Plan {
  id: string;
  /** Texto del selector. */
  opcion: string;
  /** Cómo se nombra el plan en una frase («plan hasta 3 fincas»). */
  nombre: string;
  /** Precio anual en euros, o null si está por confirmar. TODO(Roberto): confirmar si incluye IVA. */
  precioAnual: number | null;
}

export const planes: Plan[] = [
  { id: 'hasta-3', opcion: 'Hasta 3', nombre: 'hasta 3 fincas', precioAnual: null },
  { id: 'hasta-8', opcion: 'Hasta 8', nombre: 'hasta 8 fincas', precioAnual: null },
  { id: 'sin-limite', opcion: 'Sin límite', nombre: 'sin límite de fincas', precioAnual: null },
];

/** Equivalente mensual redondeado hacia arriba («menos de 5 € al mes»), o null. */
export const mensual = (plan: Plan) => (plan.precioAnual === null ? null : Math.ceil(plan.precioAnual / 12));
