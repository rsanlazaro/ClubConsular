import React from 'react'
import { asset } from '../config/demo'

const Seal = ({ label = 'Establecimiento Distinguido CDC', sub = 'Club Diplomático & Consular', size }) => (
  <div className="seal" style={size ? { width: size } : undefined}>
    <div>
      <img src={asset('/img/logo-gold.png')} alt="" />
      <b>{label}</b>
      <small>{sub}</small>
    </div>
  </div>
)

export default Seal
