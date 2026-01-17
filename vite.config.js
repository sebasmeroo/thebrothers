import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
        open: true
    },
    build: {
        // Optimizaciones de build
        target: 'esnext',
        minify: 'esbuild',
        cssMinify: true,
        // Code splitting automático
        rollupOptions: {
            output: {
                manualChunks: {
                    // Separar vendor de React
                    'react-vendor': ['react', 'react-dom'],
                    'router': ['react-router-dom'],
                }
            }
        },
        // Reducir tamaño de chunks
        chunkSizeWarningLimit: 500,
    },
    // Optimizaciones de desarrollo
    optimizeDeps: {
        include: ['react', 'react-dom', 'react-router-dom', 'lucide-react']
    }
})
