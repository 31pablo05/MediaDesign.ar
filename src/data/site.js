// ─────────────────────────────────────────────
// Datos del estudio — una sola fuente de verdad.
// Cambiá acá y se actualiza en toda la web.
// ─────────────────────────────────────────────

export const SITE = {
  // Nombre, teléfono y ciudad tienen que coincidir EXACTO con la ficha
  // de Google, Instagram, Facebook y WhatsApp (es lo que Google compara).
  name: 'Media Design',
  // URL pública de la web (canonical, imagen al compartir y sitemap).
  // Si la cambiás, cambiá también `site` en astro.config.mjs y robots.txt.
  url: 'https://www.mediadesign.com.ar',
  tagline: 'Estudio Digital Integral',
  city: 'Trelew, Chubut',
  locality: 'Trelew',
  region: 'Chubut',
  // Zonas donde atienden en persona (además del trabajo remoto en todo el país)
  areas: ['Trelew', 'Rawson', 'Playa Unión', 'Gaiman', 'Puerto Madryn'],

  // Descripción oficial: la misma idea que la ficha de Google
  description:
    'Estudio digital integral en Trelew, Chubut. Diseño y desarrollo web, gestión de redes sociales, fotos y reels, y branding para negocios de la Patagonia y de todo el país.',

  // WhatsApp: formato internacional sin "+" ni espacios
  whatsapp: '5492805123541',
  whatsappLabel: '280 512-3541',
  telefonoIntl: '+54 9 280 512-3541',
  email: '', // TODO: email del estudio (cuando esté, aparece en contacto y en Google)

  instagram: 'https://www.instagram.com/mediadesign.ar/',
  instagramHandle: '@mediadesign.ar',
  // TODO: cambiar por facebook.com/mediadesign.ar cuando la página tenga nombre de usuario
  facebook: 'https://www.facebook.com/profile.php?id=61564599392132',
  // TODO: link de la ficha de Google (Compartir → copiar link)
  googleBusiness: '',

  horario: 'Lunes a viernes · 9 a 18 h',
  // Mismo horario en formato para Google (datos estructurados)
  horarioSchema: { dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '09:00', cierra: '18:00' },

  // Fundadores (datos estructurados). sameAs: sus cuentas personales.
  fundadores: [
    { name: 'Yamila Almendra', jobTitle: 'Directora creativa', sameAs: [] },
    { name: 'Pablo Proboste', jobTitle: 'Director de estrategia', sameAs: ['https://www.instagram.com/devcraftp/'] },
  ],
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
