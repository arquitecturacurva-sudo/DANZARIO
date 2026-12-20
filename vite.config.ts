import reels from './api/reels';
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import testimonials, { loadTestimonials } from './api/testimonials';

function mountSheets(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/reels', reels);
  server.middlewares.use('/api/testimonials', testimonials);
}

export default defineConfig({
  plugins: [react(), {
    name: 'sheets',
    async generateBundle() {
      // Only include the public fields returned by the carousel API.
      try {
        const items = await loadTestimonials();
        this.emitFile({ type: 'asset', fileName: 'testimonios.json', source: JSON.stringify(items) });
        console.log('Testimonios de respaldo:', items.length);
      } catch {
        this.warn('No se pudo generar el respaldo de testimonios desde Sheets.');
      }
    },
    configureServer: mountSheets,
    configurePreviewServer: mountSheets,
  }],
});
