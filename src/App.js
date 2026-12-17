import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import DefaultLayout from './layout/DefaultLayout'
import { ProtectedRoute, PublicOnlyRoute } from './components'
import Home from './views/home/Home'
import Login from './views/portal/Login'
import PortalLayout from './views/portal/PortalLayout'
import Verificar from './views/verify/Verificar'
import DirectorioInternacional from './views/directory/DirectorioInternacional'
import MembresiasPage from './views/membership/MembresiasPage'
import AfiliacionPage from './views/membership/AfiliacionPage'
import Page404 from './views/pages/page404/Page404'
import portalRoutes from './routes'
import { BASE } from './config/demo'

const App = () => (
  <AuthProvider>
    <ToastProvider>
      <BrowserRouter basename={BASE.replace(/\/$/, '') || '/'}>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/membresias" element={<MembresiasPage />} />
            <Route path="/afiliacion" element={<AfiliacionPage />} />
            <Route path="/verificar/:folio" element={<Verificar />} />
            <Route
              path="/directorio/:iso?"
              element={
                <main>
                  <DirectorioInternacional standalone />
                </main>
              }
            />
            <Route
              path="/miembros/login"
              element={
                <PublicOnlyRoute>
                  <Login />
                </PublicOnlyRoute>
              }
            />
            <Route
              path="/miembros"
              element={
                <ProtectedRoute>
                  <PortalLayout />
                </ProtectedRoute>
              }
            >
              {portalRoutes.map(({ path, element: Element }) =>
                path ? (
                  <Route key={path} path={path} element={<Element />} />
                ) : (
                  <Route key="index" index element={<Element />} />
                ),
              )}
            </Route>
            <Route path="*" element={<Page404 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  </AuthProvider>
)

export default App