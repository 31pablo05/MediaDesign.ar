// ─────────────────────────────────────────────
// Conexión con Sanity SIN librerías: un fetch a la API pública
// al momento de compilar la web. Si Sanity no está configurado
// o falla, devuelve null y la web usa los datos de respaldo.
//
// Variables de entorno (Vercel → Settings → Environment Variables
// y archivo .env en la raíz para trabajar en local):
//   PUBLIC_SANITY_PROJECT_ID = el Project ID de sanity.io/manage
//   PUBLIC_SANITY_DATASET    = production
// ─────────────────────────────────────────────

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const apiVersion = '2025-02-19';
// Solo para pruebas locales con un servidor simulado
const apiOverride = import.meta.env.SANITY_API_URL;

const cache = new Map();

export async function sanityQuery(query, params = {}) {
  if (!projectId && !apiOverride) return null;

  const base = apiOverride || `https://${projectId}.apicdn.sanity.io/v${apiVersion}/data/query/${dataset}`;
  const search = new URLSearchParams({ query });
  for (const [key, value] of Object.entries(params)) {
    search.set(`$${key}`, JSON.stringify(value));
  }
  const url = `${base}?${search}`;

  if (!cache.has(url)) {
    cache.set(
      url,
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((json) => json.result ?? null)
        .catch((err) => {
          console.warn(`[sanity] No se pudo leer el contenido (${err.message}). Se usan los datos de respaldo.`);
          return null;
        })
    );
  }
  return cache.get(url);
}

// Proyección GROQ reutilizable para imágenes
export const IMG = `{
  "url": asset->url,
  "w": asset->metadata.dimensions.width,
  "h": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip,
  hotspot,
  alt
}`;

/**
 * Arma la URL de una imagen. Si viene de Sanity, la pide redimensionada
 * y en el mejor formato (webp/avif) usando su CDN de imágenes.
 * Si es una imagen local (/public), la devuelve tal cual.
 */
export function imgUrl(image, { w, h, q = 80 } = {}) {
  if (!image?.url) return '';
  if (!image.url.startsWith('https://cdn.sanity.io/images/')) return image.url;

  const params = new URLSearchParams({ auto: 'format', q: String(q) });
  if (w) params.set('w', String(w));
  if (h) params.set('h', String(h));
  // Recorte solo cuando se piden ancho y alto (si no, mantiene la proporción)
  if (w && h) {
    params.set('fit', 'crop');
    if (image.hotspot) {
      params.set('crop', 'focalpoint');
      params.set('fp-x', String(image.hotspot.x));
      params.set('fp-y', String(image.hotspot.y));
    }
  }
  return `${image.url}?${params}`;
}

/** srcset con el ancho pedido y el doble (pantallas retina). */
export function imgSrcset(image, { w, h, q } = {}) {
  if (!image?.url?.startsWith('https://cdn.sanity.io/images/') || !w) return undefined;
  return [1, 2]
    .map((x) => `${imgUrl(image, { w: w * x, h: h ? h * x : undefined, q })} ${w * x}w`)
    .join(', ');
}
