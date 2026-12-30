import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/get-problems': 'http://127.0.0.1:5001',
      '/add-problem': 'http://127.0.0.1:5001',
      '/delete-problem': 'http://127.0.0.1:5001',
      '/edit-topic': 'http://127.0.0.1:5001',
      '/search-by-name': 'http://127.0.0.1:5001',
      '/search-by-topic': 'http://127.0.0.1:5001',
      '/update-field': 'http://127.0.0.1:5001',
      '/filter-difficulty': 'http://127.0.0.1:5001',
      '/filter-problems': 'http://127.0.0.1:5001',
      '/distinct-topic': 'http://127.0.0.1:5001',
      '/reviewed': 'http://127.0.0.1:5001',
      '/get-needs-review': 'http://127.0.0.1:5001'
    },
  },
})
