import { DEMO } from '../config/demo'

const BASE = import.meta.env.VITE_API_URL || '/api'

// Demostración (GitHub Pages): la API se simula en el navegador. En el build normal este import se elimina.
const mock = DEMO ? import('./mockApi') : null

let authToken = null
export const setToken = (token) => {
  authToken = token
}

async function request(method, path, body) {
  if (mock) return (await mock).mockRequest(method, path, body, authToken)
  let res
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('No hay conexión con el servidor. Intente de nuevo.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.message || 'Ocurrió un error inesperado')
    err.status = res.status
    err.errors = data.errors
    throw err
  }
  return data
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body = {}) => request('POST', path, body),
  put: (path, body = {}) => request('PUT', path, body),
  del: (path) => request('DELETE', path),
}
