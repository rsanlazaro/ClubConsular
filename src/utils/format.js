export const money = (n, currency = 'USD') =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency }).format(Number(n) || 0)

const toDate = (d) => (typeof d === 'string' && d.length === 10 ? new Date(`${d}T12:00:00`) : new Date(d))

export const fdate = (d) =>
  d ? toDate(d).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) : '—'

export const monthYear = (d) =>
  d ? toDate(d).toLocaleDateString('es-MX', { month: '2-digit', year: 'numeric' }) : '—'

export const shortDate = (d) => {
  const x = toDate(d)
  return {
    day: x.toLocaleDateString('es-MX', { day: '2-digit' }),
    month: x.toLocaleDateString('es-MX', { month: 'short' }).replace('.', '').toUpperCase(),
  }
}

export const ESTADOS = {
  activo: 'Membresía vigente',
  vencido: 'Membresía vencida',
  pendiente_pago: 'Pago pendiente',
  pendiente_revision: 'Pendiente de aprobación del Consejo',
  rechazado: 'Solicitud no aprobada',
}

/** Nombre que aparece en credencial, certificado y directorio. */
export const titular = (m) => (m.categoria !== 'individual' && m.org ? m.org : m.nombre)
