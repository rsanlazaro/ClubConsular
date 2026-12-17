import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/** Páginas como el login: si ya hay sesión, se envía al portal. */
const PublicOnlyRoute = ({ children }) => {
  const { member, loading } = useAuth()
  if (loading) return null
  if (member) return <Navigate to="/miembros" replace />
  return children
}

export default PublicOnlyRoute
