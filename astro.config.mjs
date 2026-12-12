// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

// Astro lädt .env erst NACH der Config. Hier lesen wir sie deshalb selbst ein
// (offizieller Weg laut Astro-Doku), damit PUBLIC_SITE_URL auch hier ankommt.
const { PUBLIC_SITE_URL } = loadEnv(process.env['NODE_ENV'] ?? 'development', process.cwd(), '');

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Wird für Canonical-URLs und später die Sitemap gebraucht.
  site: PUBLIC_SITE_URL || 'http://localhost:4321',
  // Kleine CSS-Dateien direkt ins HTML schreiben: spart einen Request und
  // bringt den ersten sichtbaren Inhalt schneller auf den Bildschirm (LCP).
  build: {
    inlineStylesheets: 'auto',
  },
  // Interne Links beim Hovern vorladen, damit Seitenwechsel sofort wirken.
  prefetch: {
    defaultStrategy: 'hover',
  },
});
