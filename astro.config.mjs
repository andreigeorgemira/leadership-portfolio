// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: {
    build: {
      // Emit every script as a file so the strict CSP (script-src 'self') in
      // vercel.json and public/_headers never has to allow inline scripts.
      assetsInlineLimit: 0,
    },
  },
});
