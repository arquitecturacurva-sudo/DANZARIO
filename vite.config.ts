import reels from './api/reels';
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import testimonials from './api/testimonials';

function mountSheets(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/reels', reels);
  server.middlewares.use('/api/testimonials', testimonials);
}

export default defineConfig({
  plugins: [react(), {
    name: 'sheets',
    configureServer: mountSheets,
    configurePreviewServer: mountSheets,
  }],
});
