// ─────────────────────────────────────────────
// Datos de RESPALDO: se usan mientras Sanity no esté configurado
// o si no hay nada cargado todavía. Cuando carguen sus trabajos en
// el panel, la web deja de usar esto automáticamente.
// ─────────────────────────────────────────────

const img = (url, w, h) => ({ url, w, h });

export const clientesRespaldo = [
  { nombre: 'Club Atlético Independiente', rubro: 'Deporte' },
  { nombre: 'Instituto Médico del Sur', rubro: 'Salud' },
  { nombre: 'Clínica y Maternidad Santa María', rubro: 'Salud' },
  { nombre: 'Cedich', rubro: 'Salud' },
  { nombre: 'Panadería Liwen', rubro: 'Gastronomía' },
  { nombre: 'Pipina Pizza', rubro: 'Gastronomía' },
  { nombre: 'DONCAЯ', rubro: 'Gastronomía' },
  { nombre: 'Nura Patagonia', rubro: 'Gastronomía' },
  { nombre: 'El Artesano', rubro: 'Gastronomía' },
  { nombre: 'Bali', rubro: 'Servicios profesionales' },
  { nombre: 'Coaching de Raíz', rubro: 'Servicios profesionales' },
  { nombre: 'Vete a la Cima', rubro: 'Servicios profesionales' },
];

const c = (nombre) => clientesRespaldo.find((x) => x.nombre === nombre);

export const proyectosRespaldo = [
  {
    _id: 'r-vete', titulo: 'Diseño y desarrollo web', tipo: 'web', servicios: ['Web'], destacado: true,
    cliente: c('Vete a la Cima'), desktop: img('/trabajos/vete-a-la-cima-web.webp', 1600, 769),
  },
  {
    _id: 'r-cai-web', titulo: 'Web institucional', tipo: 'web', servicios: ['Web'], destacado: true,
    cliente: c('Club Atlético Independiente'), desktop: img('/trabajos/independiente-web.webp', 934, 444),
  },
  {
    _id: 'r-doncar', titulo: 'Redes, fotos y placas', tipo: 'placas', servicios: ['Redes', 'Contenido'], destacado: true,
    cliente: c('DONCAЯ'), imagenes: [img('/trabajos/doncar-historia.webp', 415, 750)],
  },
  {
    _id: 'r-ims', titulo: 'Reel institucional', tipo: 'reel', servicios: ['Contenido'], destacado: true,
    cliente: c('Instituto Médico del Sur'),
    video: '/trabajos/reel-institucional.mp4', poster: img('/trabajos/reel-institucional-poster.jpg', 540, 960),
  },
  {
    _id: 'r-nura', titulo: 'Placas para redes', tipo: 'placas', servicios: ['Redes'], destacado: true,
    cliente: c('Nura Patagonia'), imagenes: [img('/trabajos/nura-patagonia.webp', 400, 720)],
  },
  {
    _id: 'r-coaching', titulo: 'Landing page', tipo: 'web', servicios: ['Web'], destacado: true,
    cliente: c('Coaching de Raíz'), desktop: img('/trabajos/coaching-de-raiz-web.webp', 926, 439),
  },
  {
    _id: 'r-bali', titulo: 'Sitio portfolio', tipo: 'web', servicios: ['Web'],
    cliente: c('Bali'), desktop: img('/trabajos/bali-web.webp', 926, 444),
  },
  {
    _id: 'r-clinica', titulo: 'Gestión de redes', tipo: 'placas', servicios: ['Redes'],
    cliente: c('Clínica y Maternidad Santa María'), imagenes: [img('/trabajos/clinica-santa-maria.webp', 400, 710)],
  },
  {
    _id: 'r-artesano', titulo: 'Placas para redes', tipo: 'placas', servicios: ['Redes'],
    cliente: c('El Artesano'), imagenes: [img('/trabajos/el-artesano.webp', 415, 720)],
  },
  {
    _id: 'r-cai-placa', titulo: 'Placas deportivas', tipo: 'placas', servicios: ['Redes'],
    cliente: c('Club Atlético Independiente'), imagenes: [img('/trabajos/independiente-placa.webp', 400, 707)],
  },
];
