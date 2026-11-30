// Planes anuales. Solo cambia el número de fincas: todos incluyen todas las
// funciones (fincas, riego, lluvia y tanques).
//
// TODO(Roberto): precios provisionales. Este es el único sitio donde se
// escriben; el resto de la web los lee de aquí.

export interface Plan {
  id: string;
  /** Texto del selector. */
  opcion: string;
  /** Cómo se nombra el plan en una frase («plan hasta 3 fincas»). */
  nombre: string;
  /** Precio anual en euros. TODO(Roberto): confirmar si incluye IVA. */
  precioAnual: number;
}

export const planes: Plan[] = [
  { id: 'hasta-3', opcion: 'Hasta 3', nombre: 'hasta 3 fincas', precioAnual: 49 },
  { id: 'hasta-8', opcion: 'Hasta 8', nombre: 'hasta 8 fincas', precioAnual: 99 },
  { id: 'sin-limite', opcion: 'Sin límite', nombre: 'sin límite de fincas', precioAnual: 199 },
];

/** Equivalente mensual redondeado hacia arriba: «menos de 5 € al mes». */
export const mensual = (plan: Plan) => Math.ceil(plan.precioAnual / 12);
