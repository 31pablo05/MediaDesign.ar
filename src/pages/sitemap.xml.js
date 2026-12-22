// Sitemap generado en cada build (incluye /trabajos y las notas del blog)
import { SITE } from '../data/site.js';
import { getPosts, MIN_NOTAS_BLOG } from '../lib/content.js';

export async function GET() {
  const base = SITE.url.replace(/\/$/, '');
  const posts = await getPosts();
  const urls = [
    { loc: '/', prioridad: '1.0' },
    { loc: '/trabajos', prioridad: '0.8' },
  ];
  if (posts.length >= MIN_NOTAS_BLOG) {
    urls.push({ loc: '/blog', prioridad: '0.7' });
    posts.forEach((p) => urls.push({ loc: `/blog/${p.slug}`, prioridad: '0.6', fecha: p.fecha }));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${base}${u.loc}</loc>${u.fecha ? `\n    <lastmod>${u.fecha}</lastmod>` : ''}
    <priority>${u.prioridad}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
