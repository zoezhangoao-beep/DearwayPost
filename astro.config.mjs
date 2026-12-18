import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  site: process.env.ASTRO_SITE || 'https://zoezhangoao-beep.github.io',
  base: process.env.ASTRO_BASE || '/DearwayPost',
  integrations: [react()],
});
