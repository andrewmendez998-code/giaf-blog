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

export interface Noticia {
  slug: string; cat: string; titulo: string; fecha: string; resumen: string;
  imgs?: string[]; emoji?: string; link?: string; pronto?: boolean;
}

export const noticias: Noticia[] = [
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
    cat: 'En desarrollo',
    titulo: 'Buscador de artículos científicos integrado',
    fecha: 'Próximamente',
    resumen: 'Estamos construyendo un buscador de literatura científica con filtros por área, tipo de estudio y año de publicación.',
    pronto: true,
  },
];
