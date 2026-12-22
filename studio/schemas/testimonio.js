import { defineType, defineField } from 'sanity';

export const testimonio = defineType({
  name: 'testimonio',
  title: 'Testimonio',
  type: 'document',
  fields: [
    defineField({
      name: 'origen',
      title: '¿De dónde viene?',
      type: 'string',
      options: {
        list: [
          { title: 'Opinión de Google', value: 'google' },
          { title: 'Directo del cliente (WhatsApp, mail, etc.)', value: 'directo' },
        ],
        layout: 'radio',
      },
      initialValue: 'google',
    }),
    defineField({
      name: 'texto',
      title: 'Testimonio',
      type: 'text',
      rows: 4,
      description: 'Textual, como lo escribió el cliente.',
      validation: (Rule) => [Rule.required(), Rule.max(300).warning('Las opiniones de menos de 300 caracteres se leen mejor en la web.')],
    }),
    defineField({ name: 'nombre', title: 'Nombre', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'estrellas',
      title: 'Estrellas',
      type: 'number',
      description: 'Del 1 al 5, las mismas que puso en Google.',
      options: { list: [5, 4, 3, 2, 1] },
      hidden: ({ document }) => document?.origen !== 'google',
    }),
    defineField({
      name: 'link',
      title: 'Link a la opinión en Google',
      type: 'url',
      description: 'Opcional. En Google: Compartir opinión → copiar link.',
      hidden: ({ document }) => document?.origen !== 'google',
    }),
    defineField({ name: 'cargo', title: 'Cargo o negocio', type: 'string', description: 'Ej: "Dueña de Nura Patagonia".' }),
    defineField({ name: 'cliente', title: 'Cliente', type: 'reference', to: [{ type: 'cliente' }] }),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
      description: 'Opcional. Cuadrada, mínimo 400×400.',
    }),
    defineField({ name: 'orden', title: 'Orden', type: 'number' }),
  ],
  preview: { select: { title: 'nombre', subtitle: 'cargo', media: 'foto' } },
});
