import React from 'react'
import { fdate, titular } from '../utils/format'
import { asset } from '../config/demo'

const Certificate = ({ member }) => (
  <div className="cert">
    <div className="in">
      <img src={asset('/img/logo-navy.png')} alt="" />
      <h3>Certificado Oficial de Membresía</h3>
      <p>La Cámara Internacional Diplomática y Consular hace constar que</p>
      <div className="nm">{titular(member)}</div>
      <p>
        ha sido incorporado(a) como <b>{member.plan?.name}</b>
        {member.categoria === 'distinguido' && (
          <>
            {' '}
            y recibe la designación de <b>Establecimiento Distinguido CIDC</b>
          </>
        )}
        , en reconocimiento a su compromiso con la excelencia y la cooperación internacional.
      </p>
      <p style={{ fontSize: 14 }}>
        Folio {member.folio} · Expedido el {fdate(member.fecha_alta)}
      </p>
      <div className="sig">
        <span>Presidencia del Consejo Internacional</span>
        <span>Secretaría General</span>
      </div>
    </div>
  </div>
)

export default Certificate
