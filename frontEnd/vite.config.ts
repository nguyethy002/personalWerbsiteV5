import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import tailwindcss from 'tailwindcss';
import postcssNesting from 'postcss-nesting';

export default defineConfig({
  plugins: [react(), svgr()],
  server: {
    // In dev, /api/duolingo and /api/valorant go to the deployed functions (Hosting does this in production)
    proxy: {
      '/api/duolingo': {
        target: 'https://us-central1-thy-website.cloudfunctions.net',
        changeOrigin: true,
        rewrite: () => '/duolingo',
      },
      '/api/valorant': {
        target: 'https://us-central1-thy-website.cloudfunctions.net',
        changeOrigin: true,
        rewrite: () => '/valorant',
      },
      // League runs locally on the development key (Riot doesn't allow that key
      // on a public site); switch to the deployed function once it's live.
      '/api/league': {
        target: 'http://127.0.0.1:5175',
        rewrite: () => '/',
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
