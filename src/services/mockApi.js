/**
 * API simulada para el modo demostración (GitHub Pages, sin servidor).
 * Reproduce las respuestas de backend/controllers con datos guardados en localStorage.
 * Es la fuente de datos por defecto; con VITE_USE_API=true (npm run dev:api / build:api) se usa el backend real.
 */
import { DEMO_ACCOUNT } from '../config/demo'

const KEY = 'cdc_demo_v1'
const CURRENCY = 'USD'

// Copia de backend/config/plans.js
const PLANS = [
  {
    id: 'individual',
    name: 'Miembro Individual',
    price: 290,
    for: 'Empresarios, diplomáticos, profesionales y líderes institucionales.',
    perks: ['Credencial internacional', 'Certificado oficial', 'Perfil en el directorio', 'Acceso a eventos'],
  },
  {
    id: 'corporativo',
    name: 'Miembro Corporativo',
    price: 490,
    featured: true,
    for: 'Empresas, cámaras, asociaciones y organizaciones.',
    perks: ['Todo lo de Individual', 'Uso del sello oficial CDC', 'Difusión institucional', 'Perfil corporativo destacado'],
  },
  {
    id: 'distinguido',
    name: 'Miembro Distinguido',
    price: 990,
    for: 'Entidades seleccionadas por su trayectoria y contribución.',
    perks: ['Todo lo de Corporativo', 'Designación Establecimiento Distinguido', 'Recomendaciones institucionales', 'Presentación en eventos'],
  },
  {
    id: 'honorario',
    name: 'Miembro Honorario',
    price: 0,
    invite: true,
    for: 'Otorgada por decisión del consejo internacional del Club Diplomático & Consular.',
    perks: ['Reconocimiento del Consejo', 'Credencial y certificado', 'Acceso preferencial a eventos'],
  },
]
const getPlan = (id) => PLANS.find((p) => p.id === id) || null

/* ---------- Fechas y reglas de membresía (como services/membership.service.js) ---------- */

const today = () => new Date().toISOString().slice(0, 10)
const addMonths = (dateStr, n) => {
  const d = new Date(`${dateStr}T00:00:00Z`)
  d.setUTCMonth(d.getUTCMonth() + n)
  return d.toISOString().slice(0, 10)
}
const addOneYear = (dateStr) => addMonths(dateStr, 12)
const makeFolio = (id, year = new Date().getFullYear()) => `CDC-${year}-${String(id).padStart(4, '0')}`

const effectiveEstado = (m) => (m.estado === 'activo' && m.vigencia && m.vigencia < today() ? 'vencido' : m.estado)
const nextVigencia = (m) => addOneYear(m.vigencia && m.vigencia >= today() ? m.vigencia : today())

const toPublic = (m) => {
  const plan = getPlan(m.categoria)
  return {
    ...m,
    estado: effectiveEstado(m),
    plan: plan && { id: plan.id, name: plan.name, price: plan.price, invite: !!plan.invite },
  }
}

/* ---------- Estado persistente ---------- */

function seed() {
  const alta = addMonths(today(), -3)
  const id = 42
  const member = {
    id,
    folio: makeFolio(id, Number(alta.slice(0, 4))),
    email: DEMO_ACCOUNT.email,
    nombre: 'Alejandra Montes de Oca',
    cargo: 'Directora de Relaciones Internacionales',
    org: 'Grupo Consultor Atlántico',
    sector: 'Consultoría internacional',
    web: 'https://example.com',
    tel: '+52 55 5555 0142',
    pais: 'México',
    ciudad: 'Ciudad de México',
    descripcion:
      'Firma especializada en internacionalización de empresas, diplomacia económica y vinculación con representaciones consulares.',
    servicios: 'Consultoría en comercio exterior, Misiones comerciales, Vinculación institucional',
    categoria: 'distinguido',
    estado: 'activo',
    rol: 'miembro',
    fecha_alta: alta,
    vigencia: addOneYear(alta),
    created_at: `${alta}T10:00:00.000Z`,
  }
  return {
    nextId: 100,
    accounts: [
      {
        password: DEMO_ACCOUNT.password,
        member,
        registrations: [1],
        payments: [
          {
            id: 1,
            tipo: 'alta',
            categoria: 'distinguido',
            monto: '990.00',
            moneda: CURRENCY,
            paypal_order_id: 'DEMO-ORDER-0001',
            paypal_capture_id: 'DEMO-CAPTURE-0001',
            estado: 'completada',
            created_at: `${alta}T10:05:00.000Z`,
          },
        ],
      },
    ],
  }
}

let db = null
function load() {
  if (db) return db
  try {
    db = JSON.parse(localStorage.getItem(KEY)) || null
  } catch {
    db = null
  }
  if (!db?.accounts?.length) db = seed()
  return db
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch {
    /* sin almacenamiento: los cambios duran lo que la pestaña */
  }
}

// Eventos de ejemplo (backend/migrations/ensureSchema.js), con fechas siempre futuras
const EVENTS = [
  [1, 'Foro de Diplomacia Económica', 'Sede CDC · Ciudad de México', 2],
  [2, 'Encuentro de Cooperación Institucional', 'Formato híbrido', 3],
  [3, 'Gala anual de Establecimientos Distinguidos', 'Sede por confirmar', 5],
].map(([id, titulo, lugar, months]) => ({ id, titulo, lugar, fecha: addMonths(today(), months), descripcion: null }))

/* ---------- Directorio (copia de backend/migrations/data/directorio-osm.json) ---------- */

const TIPO_ORDER = ['Embajada', 'Consulado general', 'Consulado honorario', 'Oficina consular', 'Representación especial', 'Cámara de comercio']
const CONSULADOS = ['Consulado general', 'Consulado honorario', 'Oficina consular']
let dirPromise = null
const directory = () =>
  dirPromise ||
  (dirPromise = import('../data/directorio.json').then(({ default: rows }) =>
    rows.map(([pais_iso, pais, ciudad, tipo, nombre, direccion, telefono, sitio], i) => ({
      id: i + 1,
      pais_iso,
      pais,
      ciudad,
      tipo,
      nombre,
      sitio,
      direccion,
      telefono,
    })),
  ))
const cmp = (a, b) => String(a || '').localeCompare(String(b || ''), 'es')
const publicRep = ({ direccion, telefono, ...rest }) => rest

/* ---------- Utilidades ---------- */

const fail = (status, message, extra = {}) => {
  const err = new Error(message)
  err.status = status
  Object.assign(err, extra)
  throw err
}
const isUrlOrEmpty = (v) => !v || /^https?:\/\/\S+$/i.test(v)
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const clean = (v, max) => String(v ?? '').trim().slice(0, max)
const pick = (src, fields) =>
  Object.fromEntries(Object.entries(fields).filter(([k]) => src[k] !== undefined).map(([k, max]) => [k, clean(src[k], max)]))

const tokenFor = (m) => `demo.${m.id}`
function session(token) {
  const id = Number(String(token || '').split('.')[1])
  const acc = load().accounts.find((a) => a.member.id === id)
  if (!acc) fail(401, 'Inicie sesión para continuar')
  return acc
}
const findByEmail = (email) => load().accounts.find((a) => a.member.email === email)

function applyPayment(acc) {
  const m = acc.member
  const tipo = m.folio ? 'renovacion' : 'alta'
  Object.assign(m, { estado: 'activo', vigencia: nextVigencia(m) })
  if (!m.fecha_alta) m.fecha_alta = today()
  if (!m.folio) m.folio = makeFolio(m.id)
  const n = acc.payments.length + 1
  const payment = {
    id: n,
    tipo,
    categoria: m.categoria,
    monto: String(getPlan(m.categoria).price.toFixed(2)),
    moneda: CURRENCY,
    paypal_order_id: `DEMO-ORDER-${Date.now()}`,
    paypal_capture_id: `DEMO-CAPTURE-${String(Date.now()).slice(-8)}`,
    estado: 'completada',
    created_at: new Date().toISOString(),
  }
  acc.payments.unshift(payment)
  return payment
}

/* ---------- Rutas ---------- */

const APPLY_FIELDS = { nombre: 160, cargo: 120, org: 180, sector: 80, web: 255, tel: 40, pais: 80, ciudad: 80, descripcion: 600 }
const PROFILE_FIELDS = { org: 180, sector: 80, descripcion: 600, servicios: 400, tel: 40, web: 255, ciudad: 80, pais: 80, cargo: 120 }

const routes = [
  ['GET', /^\/membership\/plans$/, () => ({ currency: CURRENCY, plans: PLANS })],
  ['GET', /^\/config\/public$/, () => ({ paypalClientId: null, paypalEnv: 'demo', currency: CURRENCY, demo: true })],

  [
    'POST',
    /^\/auth\/login$/,
    ({ body }) => {
      const email = String(body?.email || '').trim().toLowerCase()
      const password = String(body?.password || '')
      if (!email || !password) fail(400, 'Correo y contraseña son obligatorios')
      const acc = findByEmail(email)
      if (!acc || acc.password !== password) fail(401, 'Correo o contraseña incorrectos')
      return { token: tokenFor(acc.member), member: toPublic(acc.member) }
    },
  ],

  ['GET', /^\/members\/me$/, ({ token }) => ({ member: toPublic(session(token).member) })],

  [
    'PUT',
    /^\/members\/me\/profile$/,
    ({ token, body }) => {
      const acc = session(token)
      const data = pick(body || {}, PROFILE_FIELDS)
      if (!isUrlOrEmpty(data.web)) {
        fail(422, 'Revise los campos marcados', { errors: { web: 'Use una dirección que empiece con https://' } })
      }
      Object.assign(acc.member, data)
      save()
      return { member: toPublic(acc.member) }
    },
  ],

  [
    'POST',
    /^\/membership\/apply$/,
    ({ body: b = {} }) => {
      const plan = getPlan(b.categoria)
      const email = String(b.email || '').trim().toLowerCase()
      const data = pick(b, APPLY_FIELDS)
      const errors = {}
      if (!plan) errors.categoria = 'Seleccione una categoría válida'
      if (!isEmail(email)) errors.email = 'Correo no válido'
      for (const k of ['nombre', 'tel', 'pais', 'ciudad']) if (!data[k]) errors[k] = 'Campo obligatorio'
      if (plan && plan.id !== 'individual' && !data.org) errors.org = 'Campo obligatorio'
      if (!isUrlOrEmpty(data.web)) errors.web = 'Use una dirección que empiece con https://'
      if (String(b.password || '').length < 8) errors.password = 'Mínimo 8 caracteres'
      if (b.acepto !== true) errors.acepto = 'Debe aceptar el reglamento para continuar'
      if (Object.keys(errors).length) fail(422, 'Revise los campos marcados', { errors })

      const estado = plan.invite ? 'pendiente_revision' : 'pendiente_pago'
      let acc = findByEmail(email)
      if (acc) {
        if (acc.member.estado !== 'pendiente_pago' || acc.password !== String(b.password)) {
          fail(409, 'Ya existe una cuenta con este correo. Inicie sesión en el portal de miembros.')
        }
        Object.assign(acc.member, data, { categoria: plan.id, estado })
      } else {
        const s = load()
        const id = s.nextId++
        acc = {
          password: String(b.password),
          registrations: [],
          payments: [],
          member: {
            id, folio: null, email, nombre: '', cargo: null, org: null, sector: null, web: null, tel: null,
            pais: null, ciudad: null, descripcion: null, servicios: null, ...data,
            categoria: plan.id, estado, rol: 'miembro', fecha_alta: null, vigencia: null,
            created_at: new Date().toISOString(),
          },
        }
        s.accounts.push(acc)
      }
      save()
      return { token: tokenFor(acc.member), member: toPublic(acc.member) }
    },
  ],

  // Pago simulado: sustituye a PayPal en la demostración
  [
    'POST',
    /^\/payments\/orders$/,
    ({ token }) => {
      const acc = session(token)
      const plan = getPlan(acc.member.categoria)
      if (!plan || plan.invite) fail(400, 'Esta categoría no requiere pago en línea')
      if (!['pendiente_pago', 'activo', 'vencido'].includes(effectiveEstado(acc.member))) {
        fail(400, 'Su membresía no admite pagos en este momento')
      }
      return { id: `DEMO-ORDER-${Date.now()}` }
    },
  ],
  [
    'POST',
    /^\/payments\/orders\/[^/]+\/capture$/,
    ({ token }) => {
      const acc = session(token)
      const p = applyPayment(acc)
      save()
      return { member: toPublic(acc.member), payment: { tipo: p.tipo, monto: p.monto, moneda: p.moneda, referencia: p.paypal_capture_id } }
    },
  ],
  ['GET', /^\/payments\/history$/, ({ token }) => ({ payments: session(token).payments })],

  [
    'GET',
    /^\/events$/,
    ({ token }) => {
      const acc = session(token)
      return { events: EVENTS.map((e) => ({ ...e, registrado: acc.registrations.includes(e.id) })) }
    },
  ],
  [
    'POST',
    /^\/events\/(\d+)\/register$/,
    ({ token, match }) => {
      const acc = session(token)
      if (effectiveEstado(acc.member) !== 'activo') fail(403, 'El registro a eventos requiere una membresía vigente')
      const id = Number(match[1])
      if (!EVENTS.some((e) => e.id === id)) fail(404, 'Evento no encontrado')
      if (!acc.registrations.includes(id)) acc.registrations.push(id)
      save()
      return { registrado: true }
    },
  ],
  [
    'DELETE',
    /^\/events\/(\d+)\/register$/,
    ({ token, match }) => {
      const acc = session(token)
      acc.registrations = acc.registrations.filter((x) => x !== Number(match[1]))
      save()
      return { registrado: false }
    },
  ],

  [
    'GET',
    /^\/directory\/countries$/,
    async () => {
      const by = new Map()
      for (const r of await directory()) {
        if (!r.pais_iso) continue
        const c = by.get(r.pais_iso) || { iso: r.pais_iso, pais: r.pais, total: 0, embajadas: 0, consulados: 0, camaras: 0 }
        c.total += 1
        if (r.tipo === 'Embajada') c.embajadas += 1
        else if (CONSULADOS.includes(r.tipo)) c.consulados += 1
        else if (r.tipo === 'Cámara de comercio') c.camaras += 1
        by.set(r.pais_iso, c)
      }
      return { countries: [...by.values()].sort((a, b) => cmp(a.pais, b.pais)) }
    },
  ],
  [
    'GET',
    /^\/directory\/countries\/([^/]+)$/,
    async ({ token, match }) => {
      const iso = decodeURIComponent(match[1]).toUpperCase()
      if (!/^[A-Z]{2}$/.test(iso)) fail(400, 'Código de país no válido')
      let full = false
      if (token) {
        const acc = load().accounts.find((a) => tokenFor(a.member) === token)
        full = !!acc && effectiveEstado(acc.member) === 'activo'
      }
      const items = (await directory())
        .filter((r) => r.pais_iso === iso)
        .sort((a, b) => cmp(a.ciudad, b.ciudad) || TIPO_ORDER.indexOf(a.tipo) - TIPO_ORDER.indexOf(b.tipo) || cmp(a.nombre, b.nombre))
        .map((r) => (full ? r : publicRep(r)))
      return { iso, pais: items[0]?.pais || null, full, items }
    },
  ],
  [
    'GET',
    /^\/directory\/representations$/,
    async ({ token, query }) => {
      session(token)
      const words = clean(query.get('q'), 80).toLowerCase()
      const items = (await directory())
        .filter((r) => !words || [r.nombre, r.ciudad, r.pais, r.tipo].join(' ').toLowerCase().includes(words))
        .sort((a, b) => cmp(a.pais, b.pais) || cmp(a.ciudad, b.ciudad) || cmp(a.nombre, b.nombre))
        .slice(0, 200)
      return { items }
    },
  ],

  [
    'GET',
    /^\/verify\/([^/]+)$/,
    ({ match }) => {
      const folio = decodeURIComponent(match[1]).trim().toUpperCase()
      const acc = /^CDC-\d{4}-\d{4,}$/.test(folio) && load().accounts.find((a) => a.member.folio === folio)
      if (!acc) fail(404, 'No existe un miembro con ese folio')
      const m = acc.member
      return {
        folio: m.folio,
        titular: m.categoria !== 'individual' && m.org ? m.org : m.nombre,
        categoria: getPlan(m.categoria)?.name,
        estado: effectiveEstado(m),
        vigencia: m.vigencia,
      }
    },
  ],
]

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

/** Misma firma que el request() real: devuelve los datos o lanza un Error con status/errors. */
export async function mockRequest(method, path, body, token) {
  await delay(150)
  const [pathname, qs = ''] = path.split('?')
  for (const [m, re, handler] of routes) {
    const match = m === method && pathname.match(re)
    if (match) {
      const result = await handler({ body, token, match, query: new URLSearchParams(qs) })
      return JSON.parse(JSON.stringify(result))
    }
  }
  return fail(404, 'Función no disponible en la versión de demostración')
}
