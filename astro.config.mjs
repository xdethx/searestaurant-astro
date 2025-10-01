// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

import sanity from '@sanity/astro';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), sanity({
      projectId: "zqsfuxdl", // Sanity projenizin ID'si
      dataset: "production",        // Genellikle 'production'
    })],
  vite: {
    plugins: [tailwindcss()]
  }
});