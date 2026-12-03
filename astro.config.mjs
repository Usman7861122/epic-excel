import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  integrations: [react()],
  vite: {
    cacheDir: process.env.EPIC_CACHE_DIR || undefined,
    plugins: [tailwindcss()],
  },
});
