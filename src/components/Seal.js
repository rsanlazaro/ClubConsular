import React from 'react'
import { asset } from '../config/demo'

const Seal = ({ label = 'Establecimiento Distinguido CIDC', sub = 'Cámara Internacional Diplomática y Consular', size }) => (
  <div className="seal" style={size ? { width: size } : undefined}>
    <div>
      <img src={asset('/img/logo-gold.png')} alt="" />
      <b>{label}</b>
      <small>{sub}</small>
    </div>
  </div>
)

export default Seal
