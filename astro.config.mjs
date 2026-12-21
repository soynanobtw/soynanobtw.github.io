// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// Al publicar, GitHub Actions pasa la dirección real y la carpeta en la que
// queda la web (ver .github/workflows/deploy.yml). En local se abre en la raíz.
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  // Las fuentes van dentro de la web: visitarla no envía datos a ningún tercero.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Saira',
      cssVariable: '--fuente-saira',
      fallbacks: ['sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/saira-italic.woff2'], weight: '600 900', style: 'italic' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--fuente-archivo',
      fallbacks: ['sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/archivo.woff2'], weight: '400 700', style: 'normal' }],
      },
    },
  ],
});
