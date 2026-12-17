import React from 'react'
import { Seal } from '../../components'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import RequireActive from './RequireActive'
import { absoluteUrl } from '../../config/demo'

const Sello = () => {
  const { member } = useAuth()
  const toast = useToast()
  const label = member.categoria === 'distinguido' ? 'Establecimiento Distinguido CIDC' : 'Miembro afiliado CIDC'
  const code = `<a href="${absoluteUrl(`verificar/${member.folio}`)}" title="${label}">
  <img src="${absoluteUrl('img/logo-navy.png')}" alt="${label}" width="140">
</a>`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      toast('Código copiado')
    } catch {
      toast('Seleccione el código y cópielo manualmente')
    }
  }

  return (
    <RequireActive title="Sello oficial de afiliación">
      <h2>Sello oficial de afiliación</h2>
      <p className="muted">
        Úselo en su sitio web, redes sociales, publicidad, material impreso, presentaciones y firmas electrónicas.
      </p>
      <div className="two" style={{ marginTop: 24, alignItems: 'start' }}>
        <Seal label={label} sub={`Folio ${member.folio}`} size="min(260px, 80%)" />
        <div>
          <h3 className="serif" style={{ color: 'var(--navy)', marginBottom: 10 }}>
            Código para su sitio web
          </h3>
          <pre>{code}</pre>
          <button className="btn dark" style={{ marginTop: 12 }} onClick={copy}>
            Copiar código
          </button>
          <p className="muted" style={{ fontSize: 14, marginTop: 14 }}>
            El sello enlaza a la página de verificación de su folio, donde cualquier visitante puede confirmar que su
            afiliación está vigente.
          </p>
        </div>
      </div>
    </RequireActive>
  )
}

export default Sello
