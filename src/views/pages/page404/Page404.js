import React from 'react'
import { Link } from 'react-router-dom'

const Page404 = () => (
  <main className="band cream portal-main">
    <div className="center">
      <div className="rule">Error 404</div>
      <h2>Página no encontrada</h2>
      <p className="muted" style={{ margin: '18px 0 28px' }}>
        La dirección que buscó no existe o cambió de lugar.
      </p>
      <Link className="btn dark" to="/">
        Volver al inicio
      </Link>
    </div>
  </main>
)

export default Page404
