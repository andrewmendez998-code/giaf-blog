// Media / Redes — lo más reciente que GIAF sube a Instagram.
// Para agregar un reel o post:
//   1. Guarda la miniatura en /public/media/ (vertical 4:5, ~480×600, .webp).
//      Desde un video:  ffmpeg -ss 3 -i video-ig.mp4 -frames:v 1 -vf "crop=1080:1350:0:285,scale=480:600" public/media/nombre.webp
//   2. Agrega una entrada al INICIO de `media` (se muestran ordenadas por fecha, las 4 más nuevas).
//   3. `url` = el link del post (en Instagram: ··· → Copiar enlace).

export interface MediaItem {
  titulo: string;           // corto, 2–6 palabras
  tipo: 'reel' | 'post';    // reel muestra ícono de play
  fecha: string;            // AAAA-MM-DD
  img: string;              // ruta en /public
  alt: string;              // qué se ve en la miniatura
  url: string;              // link al post de Instagram
}

export const INSTAGRAM = 'https://instagram.com/giaf.uanl';

// Redes del GIAF (botones de la sección). Agrega aquí TikTok, YouTube, etc. cuando existan.
export const redes = [
  { nombre: 'Instagram', usuario: '@giaf.uanl', url: INSTAGRAM },
  { nombre: 'Reels', usuario: 'Ver todos los reels', url: `${INSTAGRAM}/reels/` },
];

export const media: MediaItem[] = [
  {
    titulo: 'Buscador científico GIAF',
    tipo: 'reel',
    fecha: '2026-12-05',
    img: '/media/giaf-buscador-v4.webp',
    alt: 'Collage de periódicos con el titular «¿Fuentes?» y un sello que dice «No cuenta»',
    url: 'https://www.instagram.com/p/DglxyhRy9qR/',
  },
];

// Aún no se suben a Instagram. Cuando se suba uno: pega el link en `url`, quita los // y muévelo dentro de `media`.
//   {
//     titulo: 'Cajal vs. Golgi: el duelo',
//     tipo: 'reel',
//     fecha: '2026-12-05',
//     img: '/media/giaf-duelo-v2.webp',
//     alt: 'Recortes de Camillo Golgi y Santiago Ramón y Cajal bajo el título «Reazione nera»',
//     url: `${INSTAGRAM}/reels/`, // TODO: pegar el link real del reel
//   },
//   {
//     titulo: 'El hombre que dibujó el cerebro',
//     tipo: 'reel',
//     fecha: '2026-12-04',
//     img: '/media/giaf-cajal.webp',
//     alt: 'Retrato de Golgi junto a neuronas teñidas con nitrato de plata, año 1873',
//     url: `${INSTAGRAM}/reels/`, // TODO: pegar el link real del reel
//   },
//   {
//     titulo: 'Citas y referencias',
//     tipo: 'post',
//     fecha: '2026-12-03',
//     img: '/media/citas-referencias.webp',
//     alt: 'Regina Parra lee un holograma con el título Citas y Referencias',
//     url: INSTAGRAM, // TODO: pegar el link real del carrusel
//   },
