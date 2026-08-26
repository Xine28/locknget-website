import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [{
    name: 'locknget-html-entry',
    transformIndexHtml(html) {
      return html.replace('<script defer src="js/script.js"></script>', '<script type="module" src="/js/script.js"></script>');
    }
  }],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        contact: resolve(import.meta.dirname, 'contact.html'),
        waitlistSuccess: resolve(import.meta.dirname, 'waitlist-success.html'),
        script: resolve(import.meta.dirname, 'js/script.js')
      },
      output: {
        entryFileNames: chunk => chunk.name === 'script' ? 'js/script.js' : 'assets/[name]-[hash].js'
      }
    }
  }
});
