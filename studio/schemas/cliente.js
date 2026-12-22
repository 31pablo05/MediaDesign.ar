import { defineType, defineField } from 'sanity';
import { RUBROS } from './listas.js';

export const cliente = defineType({
  name: 'cliente',
  title: 'Cliente',
  type: 'document',
  fields: [
    defineField({ name: 'nombre', title: 'Nombre', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      description:
        'SVG o PNG con fondo transparente, mínimo 400 px de ancho. Ideal la versión de un solo color: en la web se muestra en negro y toma color al pasar el mouse.',
    }),
    defineField({
      name: 'rubro',
      title: 'Rubro',
      type: 'string',
      options: { list: RUBROS },
      description: 'Se usa para el filtro por rubro en /trabajos.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'url' }),
    defineField({ name: 'web', title: 'Web', type: 'url' }),
    defineField({
      name: 'enFranja',
      title: 'Mostrar en la franja de clientes',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({ name: 'orden', title: 'Orden en la franja', type: 'number' }),
  ],
  orderings: [{ title: 'Orden', name: 'orden', by: [{ field: 'orden', direction: 'asc' }] }],
  preview: {
    select: { title: 'nombre', subtitle: 'rubro', media: 'logo' },
  },
});
