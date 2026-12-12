import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.renanduartedev.com.br',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  compressHTML: true,
  fonts: [
    {
      name: "Archivo",
      cssVariable: "--font-archivo",
      provider: fontProviders.google(),
      weights: [400, 600, 700, 800],
        styles: ["normal"],
        subsets: ["latin"],
        fallbacks: ["sans-serif"],
        formats: ["woff2"],
    }
  ],
  image:
    {
      domains: ["astro.build"],
      remotePatterns: [{ protocol: "https" }],
    }
});