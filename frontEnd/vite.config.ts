import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import tailwindcss from 'tailwindcss';
import postcssNesting from 'postcss-nesting';

export default defineConfig({
  plugins: [react(), svgr()],
  server: {
    // In dev, /api/duolingo goes to the deployed function (Hosting does this in production)
    proxy: {
      '/api/duolingo': {
        target: 'https://us-central1-thy-website.cloudfunctions.net',
        changeOrigin: true,
        rewrite: () => '/duolingo',
      },
    },
  },
  css: {
    postcss: {
      plugins: [
        postcssNesting(),
        tailwindcss(),
      ],
    },
  },
});
