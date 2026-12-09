// ShopNest multi-page Vite configuration.
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const pagesRoot = resolve(projectRoot, 'pages');

export default defineConfig({
  root: pagesRoot,
  publicDir: resolve(projectRoot, 'public'),
  resolve: {
    alias: [
      {
        find: /^\/src\//,
        replacement: `${resolve(projectRoot, 'src')}/`,
      },
    ],
  },
  server: {
    proxy: {
      '/api': process.env.SHOPNEST_API_PROXY || 'http://127.0.0.1:8081',
    },
  },
  build: {
    outDir: resolve(projectRoot, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        login: resolve(pagesRoot, 'index.html'),
        signup: resolve(pagesRoot, 'signup.html'),
        home: resolve(pagesRoot, 'home.html'),
        profile: resolve(pagesRoot, 'profile.html'),
        orders: resolve(pagesRoot, 'orders.html'),
        help: resolve(pagesRoot, 'help-center.html'),
        admin: resolve(pagesRoot, 'admin.html'),
      },
    },
  },
});
