import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { esESLocale } from '@sanity/locale-es-es';
import { projectId, dataset } from './env.js';
import { schemaTypes } from './schemas/index.js';
import { structure } from './structure.js';

export default defineConfig({
  name: 'mediadesign',
  title: 'Media Design · Panel',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool(), esESLocale()],
  schema: { types: schemaTypes },
  document: {
    // "Ajustes" es un documento único: no se puede duplicar ni borrar
    actions: (prev, { schemaType }) =>
      schemaType === 'ajustes'
        ? prev.filter(({ action }) => !['duplicate', 'delete', 'unpublish'].includes(action))
        : prev,
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId !== 'ajustes'),
  },
});
