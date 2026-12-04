// Proyectos de investigación del GIAF. Editar aquí actualiza el inicio y /articulos.
export const proyectos = [
  {
    id: 'puncion-seca-analgesia',
    titulo: 'Analgesia por punción seca en patologías agudas y crónicas',
    tituloCorto: 'Analgesia por punción seca',
    categoria: 'Fisioterapia clínica',
    estado: 'En proceso',
    resumen: 'Cómo alivia el dolor la punción seca en lesiones musculoesqueléticas agudas y crónicas, y qué mecanismos neurofisiológicos lo explican.',
    descripcion: 'Evaluamos el efecto analgésico de la punción seca en condiciones musculoesqueléticas de presentación aguda y crónica. El proyecto analiza los mecanismos neurofisiológicos implicados y la respuesta clínica en distintas poblaciones.',
    tags: ['Punción seca', 'Dolor', 'Neurofisiología'],
    busqueda: 'TITLE:"dry needling"', // consulta en inglés para "Evidencia relacionada" (Europe PMC)
  },
  {
    id: 'agentes-fisicos-ejercicio',
    titulo: 'Agentes físicos y tratamiento pasivo vs. ejercicio terapéutico',
    tituloCorto: 'Agentes físicos vs. ejercicio terapéutico',
    categoria: 'Revisión sistemática',
    estado: 'En proceso',
    resumen: '¿Qué funciona mejor en rehabilitación musculoesquelética: tratamiento pasivo o ejercicio activo? Revisamos la evidencia.',
    descripcion: 'Revisión sistemática que compara la evidencia entre agentes físicos y tratamiento pasivo frente al ejercicio terapéutico activo dentro de los procesos de rehabilitación musculoesquelética.',
    tags: ['Agentes físicos', 'Ejercicio terapéutico', 'Evidencia'],
    busqueda: 'TITLE:"exercise" AND (TITLE:"electrotherapy" OR TITLE:"physical agents" OR TITLE:"electrophysical" OR TITLE:"modalities" OR TITLE:"TENS" OR TITLE:"therapeutic ultrasound")', // consulta en inglés para "Evidencia relacionada" (Europe PMC)
  },
  {
    id: 'postura-cervical-esports',
    titulo: 'Relación anatómica entre postura cervical y compresión neurovascular en esports',
    tituloCorto: 'Postura cervical y compresión neurovascular en esports',
    categoria: 'Neuroanatomía aplicada',
    estado: 'En proceso',
    resumen: 'Horas frente a la pantalla: analizamos si la postura cervical de jugadores competitivos se relaciona con compresión neurovascular.',
    descripcion: 'Analizamos la relación entre la postura cervical característica de la práctica competitiva de esports y la presencia de compresión neurovascular, con enfoque en las estructuras anatómicas de la región cervical y torácica superior.',
    tags: ['Cervical', 'Esports', 'Neuroanatomía'],
    busqueda: '(TITLE:"esports" OR TITLE:"video game" OR TITLE:"gamers") AND (neck OR cervical OR posture OR musculoskeletal)', // consulta en inglés para "Evidencia relacionada" (Europe PMC)
  },
];
