import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  site: process.env.ASTRO_SITE || 'https://dearwaypost.com',
  base: process.env.ASTRO_BASE || '/',
  integrations: [react()],
});
