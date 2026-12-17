import React, { useCallback, useEffect, useState } from 'react'
import { PayPalCheckout } from '../../components'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { api } from '../../services/api'
import { ESTADOS, fdate, money } from '../../utils/format'

const Resumen = () => {
  const { member, setMember } = useAuth()
  const toast = useToast()
  const [payments, setPayments] = useState([])
  const [showPay, setShowPay] = useState(false)

  const loadHistory = useCallback(() => {
    api
      .get('/payments/history')
      .then((r) => setPayments(r.payments))
      .catch(() => setPayments([]))
  }, [])

  useEffect(() => loadHistory(), [loadHistory])

  const onPaid = (result) => {
    setMember(result.member)
    setShowPay(false)
    loadHistory()
    toast(`Pago recibido. Vigencia hasta el ${fdate(result.member.vigencia)}`)
  }

  const plan = member.plan || {}
  const ok = member.estado === 'activo'
  const canRenew = !plan.invite && ['activo', 'vencido'].includes(member.estado)
  const mustPay = member.estado === 'pendiente_pago'

  return (
    <>
      <h2>Mi membresía</h2>
      <span className={`status${ok ? '' : ' warn'}`}>● {ESTADOS[member.estado] || member.estado}</span>

      <div className="kv">
        <div>
          <small>Folio</small>
          <b>{member.folio || '—'}</b>
        </div>
        <div>
          <small>Categoría</small>
          <b>{plan.name}</b>
        </div>
        <div>
          <small>Miembro desde</small>
          <b>{fdate(member.fecha_alta)}</b>
        </div>
        <div>
          <small>Vigencia</small>
          <b>{fdate(member.vigencia)}</b>
        </div>
      </div>

      {mustPay && (
        <>
          <h3 className="serif" style={{ color: 'var(--navy)', margin: '8px 0 6px' }}>
            Complete su pago
          </h3>
          <p className="muted">
            Su solicitud está registrada. Cubra la cuota anual de {money(plan.price)} para activar su membresía.
          </p>
          <div className="pp-wrap">
            <PayPalCheckout onSuccess={onPaid} onError={(e) => toast(e.message)} />
          </div>
        </>
      )}

      {member.estado === 'pendiente_revision' && (
        <div className="pending">
          <h3 className="serif">Solicitud en revisión</h3>
          <p>El Consejo Internacional evaluará su postulación. Su credencial y certificado se habilitarán al aprobarse.</p>
        </div>
      )}

      {canRenew && (
        <>
          <h3 className="serif" style={{ color: 'var(--navy)', margin: '8px 0 6px' }}>
            Renovación anual
          </h3>
          <p className="muted">
            Renueve por {money(plan.price)}. La vigencia se extiende un año a partir de su fecha actual de vencimiento
            {member.estado === 'vencido' ? ' (o desde hoy, si ya venció)' : ''}.
          </p>
          {showPay ? (
            <div className="pp-wrap">
              <PayPalCheckout onSuccess={onPaid} onError={(e) => toast(e.message)} />
            </div>
          ) : (
            <button className="btn dark" style={{ marginTop: 6 }} onClick={() => setShowPay(true)}>
              Renovar membresía
            </button>
          )}
        </>
      )}

      <h3 className="serif" style={{ color: 'var(--navy)', margin: '34px 0 10px' }}>
        Historial de pagos
      </h3>
      {payments.length ? (
        <div className="scroll">
          <table className="stack">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Concepto</th>
                <th>Referencia PayPal</th>
                <th style={{ textAlign: 'right' }}>Monto</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td data-l="Fecha" style={{ whiteSpace: 'nowrap' }}>{fdate(p.created_at?.slice(0, 10))}</td>
                  <td data-l="Concepto">
                    {p.tipo === 'alta' ? 'Alta' : 'Renovación'}
                    {p.estado === 'reembolsada' ? ' (reembolsado)' : ''}
                  </td>
                  <td data-l="Referencia">{p.paypal_capture_id || p.paypal_order_id}</td>
                  <td data-l="Monto" className="n">{money(p.monto, p.moneda)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="muted">Sin pagos registrados.</p>
      )}
    </>
  )
}

export default Resumen
