import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppFooter, AppHeader } from '../components'
import { DEMO } from '../config/demo'

const DefaultLayout = () => {
  const { pathname, hash } = useLocation()

  // Navegación por anclas (/#beneficios) y regreso al inicio al cambiar de página
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      {DEMO && (
        <div
          role="note"
          style={{ background: '#b8924f', color: '#0a1630', textAlign: 'center', fontSize: 13, padding: '5px 12px', letterSpacing: '.04em' }}
        >
          Versión de demostración · los datos son de ejemplo y no se procesan pagos reales
        </div>
      )}
      <AppHeader />
      <Outlet />
      <AppFooter />
    </>
  )
}

export default DefaultLayout
