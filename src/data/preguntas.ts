// Preguntas frecuentes. Pocas y reales, con tuteo y en lenguaje de finca.
// TODO(Roberto): revisar las respuestas y completar los [CONFIRMAR].

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export const preguntas: Pregunta[] = [
  {
    pregunta: '¿Puedo probarla antes de pagar?',
    respuesta:
      'Sí. Hay una cuenta demo con datos de ejemplo para que la pruebes sin compromiso y veas cómo funciona antes de contratar.',
  },
  {
    pregunta: '¿Necesito ordenador?',
    respuesta: 'No. Funciona en el móvil, en la tablet y en el ordenador. Usa el que tengas más a mano.',
  },
  {
    pregunta: '¿Funciona en la finca sin cobertura?',
    respuesta:
      'Por ahora necesitas conexión para guardar los datos, así que si en la finca no hay señal puedes apuntarlo al volver a casa. Se está trabajando para que puedas apuntar sin cobertura y se guarde solo cuando vuelva la señal.',
  },
  {
    pregunta: '¿Mis datos están seguros? ¿Quién los ve?',
    respuesta:
      'Solo tú. Tus datos son tuyos: no se venden ni se comparten con nadie. La conexión va cifrada y los datos se guardan en servidores situados en la Unión Europea.',
  },
  {
    pregunta: '¿Puedo llevarme mis datos?',
    respuesta: 'Sí. Si los pides, te los enviamos en un archivo, sin problema.',
  },
  {
    pregunta: '¿Necesito comprar sensores?',
    respuesta:
      'No. Hoy todo se apunta a mano desde la app. Los sensores llegarán como módulos opcionales: solo los tendrá quien los quiera.',
  },
  {
    pregunta: '¿Sirve para mi cultivo?',
    respuesta:
      'Sí. Lo que registra (fincas, riego, lluvia, tanques…) es común a cualquier cultivo, sea papa, viña, plátano o huerta.',
  },
  {
    pregunta: '¿Qué pasa si no renuevo?',
    respuesta:
      'Nada: no hay permanencia. Tu cuenta se pausa y tus datos se conservan [CONFIRMAR PLAZO]. Si vuelves, el año empieza a contar desde el día que pagas.',
  },
  {
    pregunta: '¿Puedo cambiar de plan?',
    respuesta: 'Sí, cuando quieras. Si subes de plan a mitad de año, pagas solo la diferencia [CONFIRMAR].',
  },
  {
    pregunta: '¿Quién me ayuda si tengo un problema?',
    respuesta:
      'Hablas directamente con el dueño de Fincasv2, la misma persona que ha hecho la app y lleva el proyecto, por WhatsApp o por llamada. Sin centralitas ni tickets.',
  },
];
