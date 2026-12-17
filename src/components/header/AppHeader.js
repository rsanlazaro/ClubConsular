import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { asset } from '../../config/demo'

const LINKS = [
  ['institucion', 'Institución'],
  ['club', 'El Club'],
  ['beneficios', 'Beneficios'],
  ['directorio', 'Directorio'],
  ['membresias', 'Membresías'],
]

const AppHeader = () => {
  const [open, setOpen] = useState(false)
  const { member } = useAuth()
  const location = useLocation()

  useEffect(() => setOpen(false), [location])

  return (
    <header>
      <div className="hbar">
        <Link className="brand" to="/">
          <img src={asset('/img/logo-gold.png')} alt="Emblema CDC" />
          <span>
            Club Diplomático
            <br />
            &amp; Consular
          </span>
        </Link>
        <button
          className="burger"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>
        <nav className={`main${open ? ' open' : ''}`}>
          {LINKS.map(([id, label]) => (
            <Link key={id} to={{ pathname: '/', hash: `#${id}` }}>
              {label}
            </Link>
          ))}
          <Link to="/afiliacion">Afiliación</Link>
          <Link className="btn" to="/miembros">
            {member ? 'Mi portal' : 'Portal de miembros'}
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default AppHeader