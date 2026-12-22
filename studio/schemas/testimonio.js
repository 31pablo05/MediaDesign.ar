import { defineType, defineField } from 'sanity';

export const testimonio = defineType({
  name: 'testimonio',
  title: 'Testimonio',
  type: 'document',
  fields: [
    defineField({
      name: 'texto',
      title: 'Testimonio',
      type: 'text',
      rows: 4,
      description: 'Textual, como lo escribió el cliente. Máximo 300 caracteres.',
      validation: (Rule) => Rule.required().max(300),
    }),
    defineField({ name: 'nombre', title: 'Nombre', type: 'string', validation: (Rule) => Rule.required() }),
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
