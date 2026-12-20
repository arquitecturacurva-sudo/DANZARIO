import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import testimonials from './api/testimonials';

function mountTestimonials(server: ViteDevServer | PreviewServer) {
  server.middlewares.use('/api/testimonials', testimonials);
}

export default defineConfig({
  plugins: [react(), {
    name: 'testimonials',
    configureServer: mountTestimonials,
    configurePreviewServer: mountTestimonials,
  }],
});
