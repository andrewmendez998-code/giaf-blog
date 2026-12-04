// Noticias del GIAF.
// Para agregar una noticia con carrusel:
//   1. Pon las fotos en /public/noticias/<slug>/ (01.webp, 02.webp…)
//   2. Crea su arreglo de slides aquí y agrégala a `noticias`
//   3. Duplica src/pages/noticias/capacitacion-metodologia-investigacion.astro con el nuevo slug
export interface Slide { src: string; alt: string; title: string; text: string; }

const M = '/noticias/metodologia-investigacion';
export const metodologiaSlides: Slide[] = [
  { src: `${M}/01-intro.webp`, alt: 'Paolo Cano presenta el módulo de Metodología de la Investigación del GIAF', title: 'Así arrancó el módulo', text: 'Paolo Cano impartió la primera capacitación del programa: un recorrido por todo el proceso de investigación, pensado para que dejara de sentirse como una materia más.' },
  { src: `${M}/02-pasos.webp`, alt: 'Cinco pasos clave del método científico', title: 'El método científico, en 5 pasos clave', text: 'De la observación a la difusión: problema, pregunta con PICO, hipótesis y diseño, recolección y análisis, y difusión científica.' },
  { src: `${M}/03-pico.webp`, alt: 'La estrategia PICO: Población, Intervención, Comparación y Resultado', title: 'La estrategia PICO', text: 'Toda buena pregunta de investigación se rompe en cuatro piezas: a quién estudias, qué evalúas, contra qué lo comparas y qué resultado mides.' },
  { src: `${M}/04-cierre.webp`, alt: 'La IA apoya, no sustituye el criterio del investigador', title: 'El cierre: el lugar de la IA', text: 'La IA puede ayudarte a buscar y a redactar, pero nunca a diseñar tu metodología ni a interpretar tus resultados.' },
];

const C = '/noticias/citas-referencias';
export const citasSlides: Slide[] = [
  { src: `${C}/01-portada.webp`, alt: 'Regina Parra lee un holograma con el título Citas y Referencias que proyecta su tablet', title: 'Citar bien es de científicos', text: 'Regina Parra impartió la capacitación de citas y referencias de la coordinación académica: por qué citar, cómo hacerlo y qué estilo usar.' },
  { src: `${C}/02-tipos-de-cita.webp`, alt: 'Cita textual contra paráfrasis', title: 'Dos formas de usar la voz de otro', text: 'La cita textual copia palabras exactas entre comillas; la paráfrasis explica la idea con tus palabras. En ambas, toda cita lleva su referencia al final.' },
  { src: `${C}/03-apa-vancouver.webp`, alt: 'Comparación entre los estilos APA 7 y Vancouver', title: 'APA 7 vs. Vancouver', text: 'APA usa autor y año con lista alfabética; Vancouver numera las citas en orden de aparición. Elige uno y sé consistente.' },
  { src: `${C}/04-prisma.webp`, alt: 'Los cuatro filtros del diagrama PRISMA 2020', title: 'El filtro PRISMA 2020', text: 'Identificación, cribado, elegibilidad e inclusión: las cuatro etapas para reportar una revisión sistemática con transparencia.' },
  { src: `${C}/05-cierre.webp`, alt: 'Cita bien, cita siempre, cita con estilo', title: 'Tu turno', text: 'En salud, la evidencia vale lo que vale su referencia. Cita bien, cita siempre, cita con estilo.' },
];

export interface Noticia {
  slug: string; cat: string; titulo: string; fecha: string; resumen: string;
  imgs?: string[]; emoji?: string; link?: string; cta?: string; pronto?: boolean;
}

export const noticias: Noticia[] = [
  {
    slug: 'citas-referencias',
    imgs: citasSlides.map((s) => s.src),
    cat: 'Capacitación',
    titulo: 'Citar bien no es de nerds: capacitación de Citas y Referencias',
    fecha: 'Diciembre 2026',
    resumen: 'Regina Parra explicó cita textual vs. paráfrasis, APA 7 vs. Vancouver y el diagrama PRISMA 2020 para revisiones sistemáticas.',
    link: '/noticias/citas-referencias',
  },
  {
    slug: 'capacitacion-metodologia-investigacion',
    imgs: metodologiaSlides.map((s) => s.src),
    cat: 'Capacitación',
    titulo: 'GIAF arranca su ciclo de capacitaciones con Metodología de la Investigación',
    fecha: 'Junio 2026',
    resumen: 'Paolo Cano impartió la primera sesión del programa: método científico, PICO, búsqueda bibliográfica y el rol de la IA en investigación.',
    link: '/noticias/capacitacion-metodologia-investigacion',
  },
  {
    slug: 'nueva-pagina-giaf',
    emoji: '🌐',
    cat: 'Comunidad',
    titulo: 'GIAF estrena sitio web oficial',
    fecha: 'Junio 2026',
    resumen: 'Nuestra primera plataforma digital para reunir proyectos, artículos y noticias del grupo, abierta a estudiantes y profesionales de la salud.',
  },
  {
    slug: 'buscador-articulos',
    emoji: '🔍',
    cat: 'Herramienta',
    titulo: 'Ya está aquí: buscador científico GIAF',
    fecha: 'Diciembre 2026',
    resumen: 'Busca en PubMed, Europe PMC y OpenAlex: lo esencial de cada estudio, PDF gratis cuando existe, citas APA/Vancouver y exportación a Zotero.',
    link: '/buscador',
    cta: 'Abrir buscador →',
  },
];
