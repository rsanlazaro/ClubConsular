import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api } from '../../services/api'
import { ESTADOS, fdate } from '../../utils/format'
import { asset } from '../../config/demo'

/** Página pública a la que apuntan el QR de la credencial y el sello. */
const Verificar = () => {
  const { folio } = useParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get(`/verify/${encodeURIComponent(folio)}`)
      .then(setData)
      .catch((e) => setError(e.message))
  }, [folio])

  const vigente = data?.estado === 'activo'

  return (
    <main className="band cream portal-main">
      <div className="center" style={{ marginBottom: 30 }}>
        <div className="rule">Verificación de membresía</div>
        <h2>Folio {folio}</h2>
      </div>
      <div className="verify-card">
        <img src={asset('/img/logo-navy.png')} alt="" />
        {!data && !error && <p className="muted">Consultando…</p>}
        {error && (
          <>
            <span className="status warn">● No verificado</span>
            <p className="muted" style={{ marginTop: 14 }}>{error}</p>
          </>
        )}
        {data && (
          <>
            <span className={`status${vigente ? '' : ' warn'}`}>● {ESTADOS[data.estado] || data.estado}</span>
            <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 32, margin: '18px 0 6px' }}>
              {data.titular}
            </h3>
            <p className="muted">
              {data.categoria} · Vigencia: {fdate(data.vigencia)}
            </p>
          </>
        )}
        <p className="disc" style={{ textAlign: 'left' }}>
          La membresía CIDC acredita la pertenencia a la red de la Cámara. No es un documento de identidad oficial
          consular o diplomático.
        </p>
        <Link className="btn line" to="/" style={{ marginTop: 16 }}>
          Ir al sitio
        </Link>
      </div>
    </main>
  )
}

export default Verificar
