import React, { useEffect, useState } from 'react'
import { PayPalButtons, PayPalScriptProvider } from '@paypal/react-paypal-js'
import { DEMO } from '../config/demo'
import { api } from '../services/api'

let configPromise = null
const loadConfig = () => configPromise || (configPromise = api.get('/config/public'))

/**
 * Botones oficiales de PayPal.
 * El monto NO se define aquí: el servidor crea la orden con el precio del catálogo
 * y valida el cobro al capturarla.
 */
/** Demostración: sustituye los botones de PayPal por un pago simulado. */
const DemoCheckout = ({ onSuccess, onError }) => {
  const [busy, setBusy] = useState(false)
  const pay = async () => {
    setBusy(true)
    try {
      const { id } = await api.post('/payments/orders')
      onSuccess?.(await api.post(`/payments/orders/${encodeURIComponent(id)}/capture`))
    } catch (e) {
      onError?.(e)
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      <p className="sample">Versión de demostración: el pago se simula y no se realiza ningún cargo.</p>
      <button className="btn dark" style={{ width: '100%' }} disabled={busy} onClick={pay}>
        {busy ? 'Confirmando su pago…' : 'Simular pago'}
      </button>
    </>
  )
}

const PayPalCheckout = (props) => (DEMO ? <DemoCheckout {...props} /> : <RealCheckout {...props} />)

const RealCheckout = ({ onSuccess, onError }) => {
  const [config, setConfig] = useState(null)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    loadConfig()
      .then(setConfig)
      .catch((e) => {
        configPromise = null
        setError(e.message)
      })
  }, [])

  if (error) return <p className="form-msg">{error}</p>
  if (!config) return <p className="muted">Cargando PayPal…</p>
  if (!config.paypalClientId) return <p className="form-msg">PayPal no está configurado en el servidor.</p>

  return (
    <PayPalScriptProvider
      options={{
        clientId: config.paypalClientId,
        currency: config.currency,
        intent: 'capture',
        locale: 'es_MX',
        components: 'buttons',
      }}
    >
      {config.paypalEnv === 'sandbox' && (
        <p className="sample">Modo de pruebas (sandbox): use una cuenta de prueba de PayPal.</p>
      )}
      {busy && <p className="muted">Confirmando su pago…</p>}
      <PayPalButtons
        style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'pay' }}
        disabled={busy}
        createOrder={async () => {
          const { id } = await api.post('/payments/orders')
          return id
        }}
        onApprove={async (data) => {
          setBusy(true)
          try {
            const result = await api.post(`/payments/orders/${encodeURIComponent(data.orderID)}/capture`)
            onSuccess?.(result)
          } catch (e) {
            onError?.(e)
          } finally {
            setBusy(false)
          }
        }}
        onError={(err) => {
          onError?.(new Error(err?.message?.includes('Inicie sesión') ? err.message : 'PayPal no pudo procesar el pago. Intente de nuevo.'))
        }}
      />
    </PayPalScriptProvider>
  )
}

export default PayPalCheckout
