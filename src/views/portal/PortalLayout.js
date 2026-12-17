import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import portalRoutes from '../../routes'

const PortalLayout = () => {
  const { member, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <main className="band cream portal-main">
      <div className="dash">
        <aside className="side noprint">
          <div className="who">
            <b>{member.nombre}</b>
            <small>
              {member.plan?.name}
              {member.folio ? ` · ${member.folio}` : ''}
            </small>
          </div>
          <nav className="tabs" aria-label="Secciones del portal">
            {portalRoutes.map((r) => (
              <NavLink key={r.path || 'index'} to={r.path ? `/miembros/${r.path}` : '/miembros'} end={!r.path}>
                {r.name}
              </NavLink>
            ))}
          </nav>
          <button
            className="btn ghost"
            style={{ width: '100%', marginTop: 16, minHeight: 42 }}
            onClick={() => {
              logout()
              navigate('/')
            }}
          >
            Cerrar sesión
          </button>
        </aside>
        <section className="panel" aria-live="polite">
          <Outlet />
        </section>
      </div>
    </main>
  )
}

export default PortalLayout
