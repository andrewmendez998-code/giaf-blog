import type { APIRoute } from 'astro';
import { proyectos } from '../data/proyectos';

// Todas las páginas .astro sin parámetros + una por proyecto.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((f) => !f.includes('['))
  .map((f) => f.replace(/^\.\//, '/').replace(/\.astro$/, '').replace(/\/?index$/, '') || '/');

export const GET: APIRoute = ({ site }) => {
  const urls = [...pages, ...proyectos.map((p) => `/articulos/${p.id}`)]
    .filter((u) => u !== '/articulos/tendon-aquiles-biomecanica')
    .sort();
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u, site).href}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
