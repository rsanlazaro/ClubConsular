import Resumen from './views/portal/Resumen'
import Credencial from './views/portal/Credencial'
import Certificado from './views/portal/Certificado'
import Sello from './views/portal/Sello'
import Perfil from './views/portal/Perfil'
import Eventos from './views/portal/Eventos'
import Directorio from './views/portal/Directorio'

/** Secciones del portal de miembros (/miembros/...). El menú lateral se arma con este arreglo. */
const portalRoutes = [
  { path: '', name: 'Mi membresía', element: Resumen },
  { path: 'credencial', name: 'Credencial', element: Credencial },
  { path: 'certificado', name: 'Certificado', element: Certificado },
  { path: 'sello', name: 'Sello oficial', element: Sello },
  { path: 'perfil', name: 'Perfil en directorio', element: Perfil },
  { path: 'eventos', name: 'Eventos', element: Eventos },
  { path: 'directorio', name: 'Directorio global', element: Directorio },
]

export default portalRoutes
