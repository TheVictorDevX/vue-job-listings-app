import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  // Move 'resolve' to be a direct property of defineConfig
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server:{ // 'server' block starts here
    proxy: {
      '/api':{
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path)=>path.replace(/^\/api/,''),
      }
    },
  }, // 'server' block ends here
}); // Ensure this is the correct closing for defineConfig