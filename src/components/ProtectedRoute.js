import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { member, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <main className="band cream portal-main">
        <p className="loading-box">Cargando…</p>
      </main>
    )
  }
  if (!member) return <Navigate to="/miembros/login" replace state={{ from: location.pathname }} />
  return children
}

export default ProtectedRoute
