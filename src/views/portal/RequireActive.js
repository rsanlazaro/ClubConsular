import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { ESTADOS } from '../../utils/format'

/** Muestra el contenido solo si la membresía ya fue activada (vigente o vencida). */
const RequireActive = ({ title, children }) => {
  const { member } = useAuth()
  if (member.folio && ['activo', 'vencido'].includes(member.estado)) return children
  return (
    <>
      <h2>{title}</h2>
      <div className="pending">
        <h3 className="serif">{ESTADOS[member.estado] || 'Membresía no activa'}</h3>
        <p>
          Esta sección estará disponible cuando su membresía esté activa.{' '}
          <Link to="/miembros">Ver el estado de mi membresía</Link>.
        </p>
      </div>
    </>
  )
}

export default RequireActive
