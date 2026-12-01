import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const version = Date.now().toString();

export default defineConfig({
  define: { __APP_VERSION__: JSON.stringify(version) },
  plugins: [react(), tailwindcss(), {
    name: 'app-version',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version }) });
    },
  }],
  server: {
    port: 5173,
    allowedHosts: process.env.TRAJECTAI_PREVIEW_HOST ? [process.env.TRAJECTAI_PREVIEW_HOST] : [],
    proxy: { '/api': 'http://localhost:3001' },
  },
});
