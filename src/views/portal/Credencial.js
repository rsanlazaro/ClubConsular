import React from 'react'
import { Credential } from '../../components'
import { AVISO_CREDENCIAL } from '../../config/content'
import { useAuth } from '../../context/AuthContext'
import RequireActive from './RequireActive'

const Credencial = () => {
  const { member } = useAuth()
  return (
    <RequireActive title="Credencial internacional">
      <h2>Credencial internacional</h2>
      <p className="muted">
        Credencial digital personalizada. Preséntela en eventos y actividades de la red CIDC; el código QR permite
        verificar su vigencia.
      </p>
      <div style={{ marginTop: 22 }}>
        <Credential member={member} />
      </div>
      <p className="disc">{AVISO_CREDENCIAL}</p>
      <button className="btn line noprint" style={{ marginTop: 16 }} onClick={() => window.print()}>
        Imprimir credencial
      </button>
    </RequireActive>
  )
}

export default Credencial
