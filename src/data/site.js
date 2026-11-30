// ─────────────────────────────────────────────
// Datos del estudio — una sola fuente de verdad.
// Cambiá acá y se actualiza en toda la web.
// ─────────────────────────────────────────────

export const SITE = {
  name: 'Media Design',
  // URL pública de la web. Cuando tengan el dominio propio, cambiala acá
  // (se usa para la imagen al compartir, el canonical y el sitemap).
  url: 'https://media-design-ar.vercel.app',
  tagline: 'Estudio Digital Integral',
  city: 'Trelew, Patagonia, Argentina',

  // WhatsApp: formato internacional sin "+" ni espacios
  whatsapp: '5492805123541',
  whatsappLabel: '280-5 12 35 41',

  instagram: 'https://instagram.com/mediadesign.ar',
  instagramHandle: '@mediadesign.ar',

  horario: 'Lunes a viernes · 9 a 18 h',
};

// Plan Starter
// PRECIO: escribilo como querés que se vea, ej: '45.000'
// MP_LINK: link de suscripción de MercadoPago. Si queda vacío,
// el botón abre WhatsApp con un mensaje para pedir el plan.
export const STARTER = {
  precio: '[PRECIO]',
  mpLink: '',
};

// Arma un link de WhatsApp con mensaje precargado
export const waLink = (mensaje = '') =>
  `https://wa.me/${SITE.whatsapp}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;

export const NAV = [
  { name: 'Servicios', href: '/#servicios' },
  { name: 'Trabajos', href: '/#trabajos' },
  { name: 'Estudio', href: '/#estudio' },
  { name: 'Plan Starter', href: '/#starter' },
];
