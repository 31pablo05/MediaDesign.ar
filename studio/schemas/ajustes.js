import { defineType, defineField } from 'sanity';

export const ajustes = defineType({
  name: 'ajustes',
  title: 'Ajustes de la web',
  type: 'document',
  fields: [
    defineField({
      name: 'starterPrecio',
      title: 'Plan Starter · Precio',
      type: 'string',
      description: 'Solo el número, sin el signo $. Ej: 45.000',
    }),
    defineField({
      name: 'starterLink',
      title: 'Plan Starter · Link de MercadoPago',
      type: 'url',
      description: 'Link de suscripción. Si queda vacío, el botón abre WhatsApp para pedir el plan.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Ajustes de la web' }) },
});
