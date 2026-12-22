import { defineType, defineField, defineArrayMember } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Nota del blog',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título', type: 'string', validation: (Rule) => Rule.required().max(90) }),
    defineField({
      name: 'slug',
      title: 'Dirección (URL)',
      type: 'slug',
      options: { source: 'titulo', maxLength: 80 },
      description: 'Tocá "Generate" para crearla a partir del título.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'fecha',
      title: 'Fecha de publicación',
      type: 'date',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'portada',
      title: 'Imagen de portada',
      type: 'image',
      options: { hotspot: true },
      description: '1600×900 (16:9), JPG.',
      fields: [{ name: 'alt', title: 'Descripción (accesibilidad)', type: 'string' }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'resumen',
      title: 'Resumen',
      type: 'text',
      rows: 3,
      description: 'Se ve en el listado y cuando se comparte el link. Máximo 200 caracteres.',
      validation: (Rule) => Rule.required().max(200),
    }),
    defineField({
      name: 'cuerpo',
      title: 'Texto',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Subtítulo', value: 'h2' },
            { title: 'Subtítulo chico', value: 'h3' },
            { title: 'Cita', value: 'blockquote' },
          ],
          lists: [
            { title: 'Viñetas', value: 'bullet' },
            { title: 'Numerada', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Negrita', value: 'strong' },
              { title: 'Cursiva', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [{ name: 'href', type: 'url', title: 'URL', validation: (Rule) => Rule.uri({ scheme: ['http', 'https', 'mailto'] }) }],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Descripción (accesibilidad)', type: 'string' },
            { name: 'epigrafe', title: 'Epígrafe', type: 'string' },
          ],
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [{ title: 'Más nuevas', name: 'fechaDesc', by: [{ field: 'fecha', direction: 'desc' }] }],
  preview: { select: { title: 'titulo', subtitle: 'fecha', media: 'portada' } },
});
