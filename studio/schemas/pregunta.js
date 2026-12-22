import { defineType, defineField } from 'sanity';

export const pregunta = defineType({
  name: 'pregunta',
  title: 'Pregunta frecuente',
  type: 'document',
  fields: [
    defineField({ name: 'pregunta', title: 'Pregunta', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'respuesta',
      title: 'Respuesta',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'orden', title: 'Orden', type: 'number' }),
  ],
  orderings: [{ title: 'Orden', name: 'orden', by: [{ field: 'orden', direction: 'asc' }] }],
  preview: { select: { title: 'pregunta', subtitle: 'respuesta' } },
});
