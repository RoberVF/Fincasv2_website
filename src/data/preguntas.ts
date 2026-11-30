// Preguntas frecuentes. Pocas y reales.
// TODO(Roberto): revisar las respuestas y completar los [CONFIRMAR].

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export const preguntas: Pregunta[] = [
  {
    pregunta: '¿Qué pasa si no renuevo?',
    respuesta: 'La cuenta se pausa y tus datos se conservan [CONFIRMAR PLAZO].',
  },
  {
    pregunta: '¿Puedo cambiar de plan?',
    respuesta: 'Sí. Si subes de plan a mitad de año, pagas solo la diferencia [CONFIRMAR].',
  },
];
