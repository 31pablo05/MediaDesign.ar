// ─────────────────────────────────────────────
// Opiniones de clientes (sección #opiniones de la home).
// ─────────────────────────────────────────────

// Link de la ficha de Google para dejar una opinión
export const GOOGLE_OPINAR = 'https://g.page/r/CVpNOD1b8eS5EAI/review';

// Opiniones cargadas a mano. Se usan mientras no haya ninguna en el
// panel de Sanity (Testimonios). Siempre reales y textuales.
//
// Para sumar una, copiá este bloque adentro de los corchetes:
//
//   {
//     nombre: 'Nombre como figura en Google',
//     texto: 'La opinión, tal cual la escribió.',
//     estrellas: 5,
//     origen: 'google',   // 'google' o 'directo' (te la mandó por WhatsApp, mail, etc.)
//     cargo: '',          // opcional, ej: 'Dueña de Nura Patagonia'
//     link: '',           // opcional: en Google, Compartir opinión → copiar link
//   },
export const opinionesRespaldo = [];
