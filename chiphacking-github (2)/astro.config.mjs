import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://chiphacking.com',
  integrations: [sitemap()],
  output: 'static',
  trailingSlash: 'always',
});
