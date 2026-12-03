import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  integrations: [tailwind()],
  adapter: cloudflare(),
  output: 'static',
  redirects: {
    // Judul buku diganti dari "Workbook" ke "HURUFI"; link lama yang sudah dibagikan tetap jalan
    '/katalog/metode-baca-quran-workbook-belajar-bertahap-dari-huruf-hingga-ayat':
      '/katalog/metode-baca-quran-hurufi-belajar-bertahap-dari-huruf-hingga-ayat',
  },
});
