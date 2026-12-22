import { defineType, defineField } from 'sanity';
import { SERVICIOS } from './listas.js';

const esTipo = (...tipos) => ({ document }) => !tipos.includes(document?.tipo);

const requeridoSi = (tipos, mensaje) => (Rule) =>
  Rule.custom((value, { document }) => {
    if (!tipos.includes(document?.tipo)) return true;
    if (Array.isArray(value) ? value.length === 0 : !value) return mensaje;
    return true;
  });

export const proyecto = defineType({
  name: 'proyecto',
  title: 'Trabajo',
  type: 'document',
  fields: [
    defineField({
      name: 'titulo',
      title: 'Título',
      type: 'string',
      description: 'Qué hicieron. Ej: "Web institucional", "Reel de apertura", "Placas para redes".',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'cliente',
      title: 'Cliente',
      type: 'reference',
      to: [{ type: 'cliente' }],
      description: 'Si el cliente no existe, crealo con "Crear nuevo".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tipo',
      title: 'Tipo de trabajo',
      type: 'string',
      description: 'Define cómo se muestra en la web.',
      options: {
        list: [
          { title: 'Web — notebook + celular', value: 'web' },
          { title: 'Reel / video vertical', value: 'reel' },
          { title: 'Placas / feed', value: 'placas' },
          { title: 'Marca / branding', value: 'marca' },
        ],
        layout: 'radio',
      },
      initialValue: 'placas',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'servicios',
      title: 'Servicios',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: SERVICIOS, layout: 'grid' },
      description: 'Se usan para los filtros de la web.',
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'destacado',
      title: 'Destacado en la home',
      type: 'boolean',
      description: 'La home muestra hasta 6 destacados. El resto aparece en /trabajos.',
      initialValue: false,
    }),
    defineField({
      name: 'orden',
      title: 'Orden',
      type: 'number',
      description: 'Número más bajo = aparece primero. Si lo dejás vacío, va por fecha.',
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción corta',
      type: 'text',
      rows: 3,
      description: '1 o 2 frases: qué necesitaba el cliente y qué hicieron. Se ve al abrir el trabajo.',
      validation: (Rule) => Rule.max(240),
    }),
    defineField({
      name: 'url',
      title: 'Link',
      type: 'url',
      description: 'Web del cliente, Instagram o el posteo. Opcional.',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
    }),

    // ── WEB ─────────────────────────────
    defineField({
      name: 'capturaDesktop',
      title: 'Captura desktop (página completa)',
      type: 'image',
      description:
        '1440 px de ancho, página COMPLETA (alto libre, ideal menos de 8000 px). JPG o PNG. En Chrome: F12 → Ctrl+Shift+P → "Capture full size screenshot" con la ventana en 1440 px.',
      hidden: esTipo('web'),
      validation: requeridoSi(['web'], 'Subí la captura desktop.'),
    }),
    defineField({
      name: 'capturaMobile',
      title: 'Captura mobile (página completa)',
      type: 'image',
      description:
        '390 px de ancho (o 780 px si la sacás en alta), página COMPLETA. En Chrome: F12 → modo celular (iPhone 12/13/14) → "Capture full size screenshot".',
      hidden: esTipo('web'),
      validation: requeridoSi(['web'], 'Subí la captura mobile.'),
    }),

    // ── REEL ────────────────────────────
    defineField({
      name: 'video',
      title: 'Video (MP4)',
      type: 'file',
      options: { accept: 'video/mp4' },
      description:
        'MP4 (H.264), vertical 9:16, 720×1280 o 1080×1920, entre 15 y 45 segundos. Ideal menos de 8 MB (máximo 15 MB). Se reproduce sin sonido en la web, con botón para activarlo.',
      hidden: esTipo('reel'),
      validation: requeridoSi(['reel'], 'Subí el video.'),
    }),
    defineField({
      name: 'poster',
      title: 'Portada del video',
      type: 'image',
      description: 'JPG 1080×1920 (9:16). Es lo que se ve antes de que arranque el video.',
      hidden: esTipo('reel'),
      validation: requeridoSi(['reel'], 'Subí la portada del video.'),
    }),

    // ── PLACAS / MARCA ─────────────────
    defineField({
      name: 'imagenes',
      title: 'Imágenes',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Descripción (accesibilidad)', type: 'string' }],
        },
      ],
      options: { layout: 'grid' },
      description:
        'De 1 a 9. Feed: 1080×1350 (4:5). Historias: 1080×1920 (9:16). Cuadradas: 1080×1080. La primera es la portada.',
      hidden: esTipo('placas', 'marca'),
      validation: (Rule) =>
        Rule.max(9).custom((value, { document }) => {
          if (!['placas', 'marca'].includes(document?.tipo)) return true;
          return value && value.length ? true : 'Subí al menos una imagen.';
        }),
    }),
  ],
  orderings: [
    { title: 'Orden', name: 'orden', by: [{ field: 'orden', direction: 'asc' }, { field: 'fecha', direction: 'desc' }] },
    { title: 'Más nuevos', name: 'fechaDesc', by: [{ field: 'fecha', direction: 'desc' }] },
  ],
  preview: {
    select: {
      titulo: 'titulo',
      cliente: 'cliente.nombre',
      tipo: 'tipo',
      destacado: 'destacado',
      desktop: 'capturaDesktop',
      poster: 'poster',
      imagen: 'imagenes.0',
    },
    prepare({ titulo, cliente, tipo, destacado, desktop, poster, imagen }) {
      const etiquetas = { web: 'Web', reel: 'Reel', placas: 'Placas', marca: 'Marca' };
      return {
        title: `${cliente || 'Sin cliente'} — ${titulo || ''}`,
        subtitle: `${etiquetas[tipo] || ''}${destacado ? ' · ★ Destacado' : ''}`,
        media: desktop || poster || imagen,
      };
    },
  },
});
