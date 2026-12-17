import React from 'react'
import { Link } from 'react-router-dom'
import { AVISO_CREDENCIAL, CONTACTO } from '../config/content'
import { asset } from '../config/demo'

const AppFooter = () => (
  <footer>
    <div className="fgrid3">
      <div>
        <img src={asset('/img/logo-gold.png')} alt="Club Diplomático & Consular" />
        <p>
          Cámara Internacional Diplomática y Consular. Una red global de confianza, prestigio y oportunidades
          internacionales.
        </p>
      </div>
      <div>
        <h4>Navegación</h4>
        <Link to={{ pathname: '/', hash: '#institucion' }}>Institución</Link>
        <Link to={{ pathname: '/', hash: '#club' }}>El Club</Link>
        <Link to={{ pathname: '/', hash: '#beneficios' }}>Beneficios</Link>
        <Link to="/directorio">Directorio internacional</Link>
        <Link to="/membresias">Membresías</Link>
        <Link to="/miembros">Portal de miembros</Link>
      </div>
      <div>
        <h4>Contacto</h4>
        <p style={{ margin: 0 }}>
          {CONTACTO.web}
          <br />
          {CONTACTO.email}
          <br />
          {CONTACTO.telefono}
        </p>
      </div>
    </div>
    <div className="legal">
      © {new Date().getFullYear()} Cámara Internacional Diplomática y Consular · {AVISO_CREDENCIAL}
    </div>
  </footer>
)

export default AppFooter