import React from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { monthYear } from '../utils/format'
import { absoluteUrl, asset } from '../config/demo'

/** Credencial digital. El QR abre la página pública de verificación del folio. */
const Credential = ({ member }) => {
  const verifyUrl = absoluteUrl(`verificar/${member.folio}`)
  return (
    <div className="cred">
      <div className="t">
        Club Diplomático &amp; Consular
        <small>Cámara Internacional Diplomática y Consular</small>
      </div>
      <img className="lg" src={asset('/img/logo-gold.png')} alt="" />
      <div className="nm">
        {member.nombre}
        <small>
          {member.plan?.name}
          {member.org ? ` · ${member.org}` : ''}
        </small>
      </div>
      <div className="ft">
        <div>
          Folio<b>{member.folio}</b>
        </div>
        <div>
          Vigencia<b>{monthYear(member.vigencia)}</b>
        </div>
        <QRCodeSVG value={verifyUrl} size={58} marginSize={1} fgColor="#0a1630" title="Verificar membresía" />
      </div>
    </div>
  )
}

export default Credential
