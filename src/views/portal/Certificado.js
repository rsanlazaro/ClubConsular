import React from 'react'
import { Certificate } from '../../components'
import { useAuth } from '../../context/AuthContext'
import RequireActive from './RequireActive'

const Certificado = () => {
  const { member } = useAuth()
  return (
    <RequireActive title="Certificado oficial">
      <h2>Certificado oficial</h2>
      <p className="muted" style={{ marginBottom: 22 }}>
        Certificado institucional de afiliación.
      </p>
      <Certificate member={member} />
      <button className="btn line noprint" style={{ marginTop: 16 }} onClick={() => window.print()}>
        Imprimir / guardar como PDF
      </button>
    </RequireActive>
  )
}

export default Certificado
