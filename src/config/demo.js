/**
 * Datos estáticos (maqueta, GitHub Pages): sin servidor, API simulada en el navegador.
 * Es el modo por defecto; VITE_USE_API=true (npm run dev:api / build:api) conecta con el backend real.
 */
export const DEMO = import.meta.env.VITE_USE_API !== 'true'

/** Cuenta precargada con membresía vigente. */
export const DEMO_ACCOUNT = { email: 'miembro@demo.cidc.test', password: 'Demo2026' }

/** Ruta pública de la app (en GitHub Pages incluye el nombre del repositorio). */
export const BASE = import.meta.env.BASE_URL

/** URL de un archivo de /public respetando la ruta base. */
export const asset = (p) => `${BASE}${p.replace(/^\//, '')}`

/** URL absoluta de una página de la app (QR de la credencial, código del sello). */
export const absoluteUrl = (p) => `${window.location.origin}${asset(p)}`
