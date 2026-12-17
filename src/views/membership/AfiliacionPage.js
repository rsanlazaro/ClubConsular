import React from 'react'
import { useSearchParams } from 'react-router-dom'
import Afiliacion from './Afiliacion'

/** Vista /afiliacion: formulario de registro. Acepta ?plan=<id> para preseleccionar la categoría. */
const AfiliacionPage = () => {
  const [params] = useSearchParams()
  return (
    <main>
      <Afiliacion preselected={params.get('plan') || ''} />
    </main>
  )
}

export default AfiliacionPage
