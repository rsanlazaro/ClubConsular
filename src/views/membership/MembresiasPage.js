import React from 'react'
import { useNavigate } from 'react-router-dom'
import Membresias from './Membresias'

/** Vista /membresias: categorías completas. Al elegir una se abre el formulario de afiliación. */
const MembresiasPage = () => {
  const navigate = useNavigate()
  return (
    <main>
      <Membresias onChoose={(id) => navigate(`/afiliacion?plan=${encodeURIComponent(id)}`)} />
    </main>
  )
}

export default MembresiasPage
