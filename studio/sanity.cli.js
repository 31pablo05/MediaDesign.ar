import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './env.js';

export default defineCliConfig({
  api: { projectId, dataset },
  // Dirección del panel: https://mediadesign.sanity.studio
  // Si está tomada, al hacer "npm run deploy" te pide otra.
  studioHost: 'mediadesign',
});
