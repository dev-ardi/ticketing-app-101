import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    resolve: {
    alias: {
      '@': '/resources/js',
      '@admin': '/resources/admin',
    },
  },
    plugins: [
        laravel({
            input:[ 'resources/css/app.css','resources/js/app.jsx','resources/admin/app.jsx'],
            ssr: 'resources/js/ssr.jsx',
            refresh: true,
        }),
        react(),
    ],
});
