import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Por defecto (`npm run dev` / `npm run build`): datos estáticos simulados en el navegador,
 * sin backend, con una cuenta precargada. El build sirve para GitHub Pages (ver .env.production).
 * Con backend (`npm run dev:api` / `npm run build:api`): API real; build/ lo sirve server.js.
 */
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const demo = env.VITE_USE_API !== 'true'
  const outDir = 'build'

  // GitHub Pages: 404.html con la misma app para que funcionen los enlaces directos
  // (/miembros/credencial, /verificar/...) y .nojekyll para que publique todo tal cual.
  const ghPages = {
    name: 'gh-pages-fallback',
    apply: 'build',
    closeBundle() {
      const dir = path.resolve(process.cwd(), outDir)
      fs.copyFileSync(path.join(dir, 'index.html'), path.join(dir, '404.html'))
      fs.writeFileSync(path.join(dir, '.nojekyll'), '')
    },
  }

  return {
    base: demo && command === 'build' ? env.BASE_PATH || '/' : '/',
    build: {
      outDir, // server.js sirve build/ cuando se compila con build:api
      emptyOutDir: true,
    },
    // Permite JSX en archivos .js (misma convención que la plantilla CoreUI)
    esbuild: {
      loader: 'jsx',
      include: /src\/.*\.jsx?$/,
      exclude: [],
    },
    optimizeDeps: {
      esbuildOptions: {
        loader: { '.js': 'jsx' },
      },
    },
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' }, // evita el aviso de Sass
      },
    },
    plugins: [react(), ...(demo ? [ghPages] : [])],
    server: {
      port: 3000,
      proxy: demo ? undefined : { '/api': 'http://localhost:4000' },
    },
  }
})
