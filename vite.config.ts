import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    build: {
      rollupOptions: {
        input: {
          home: path.resolve(__dirname, 'index.html'),
          mission: path.resolve(__dirname, 'mission.html'),
          story: path.resolve(__dirname, 'story.html'),
          projects: path.resolve(__dirname, 'projects.html'),
          updates: path.resolve(__dirname, 'updates.html'),
          contact: path.resolve(__dirname, 'contact.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
