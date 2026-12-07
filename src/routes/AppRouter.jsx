import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { HOME_BY_ROLE } from '../config/roles'
import ProtectedRoute from './ProtectedRoute'
import DashboardLayout from '../components/layouts/DashboardLayout'

import Login from '../pages/auth/Login'
import NoAutorizado from '../pages/auth/NoAutorizado'
import Inicio from '../pages/Inicio'
import Dashboard from '../pages/Dashboard'
import Dispositivos from '../pages/Dispositivos'
import Monitoreo from '../pages/Monitoreo'
import Mantenimiento from '../pages/Mantenimiento'
import Estadisticas from '../pages/Estadisticas'
import Usuarios from '../pages/Usuarios'
import Ubicaciones from '../pages/Ubicaciones'
import Agentes from '../pages/Agentes'
import Configuracion from '../pages/Configuracion'
import Incidencias from '../pages/incidencias/Incidencias'
import NuevaIncidencia from '../pages/incidencias/NuevaIncidencia'
import DetalleIncidencia from '../pages/incidencias/DetalleIncidencia'

const APP_ROUTES = [
  { path: '/inicio', permission: 'inicio.ver', element: <Inicio /> },
  { path: '/dashboard', permission: 'dashboard.ver', element: <Dashboard /> },

  { path: '/dispositivos', permission: 'dispositivos.ver', element: <Dispositivos /> },
  { path: '/monitoreo', permission: 'monitoreo.ver', element: <Monitoreo /> },
  { path: '/mantenimiento', permission: 'mantenimiento.ver', element: <Mantenimiento /> },
  { path: '/estadisticas', permission: 'estadisticas.ver', element: <Estadisticas /> },

  // Una sola página de incidencias con distintas "vistas"
  {
    path: '/incidencias',
    permission: ['incidencias.ver_todas', 'incidencias.ver_area'],
    element: <Incidencias key="todas" vista="todas" />,
  },
  { path: '/incidencias/cola', permission: 'incidencias.cola', element: <Incidencias key="cola" vista="cola" /> },
  { path: '/incidencias/asignadas', permission: 'incidencias.asignadas', element: <Incidencias key="asignadas" vista="asignadas" /> },
  { path: '/incidencias/propias', permission: 'incidencias.propias', element: <Incidencias key="propias" vista="propias" /> },
  { path: '/incidencias/nueva', permission: 'incidencias.crear', element: <NuevaIncidencia /> },
  { path: '/incidencias/:id', permission: 'incidencias.detalle', element: <DetalleIncidencia /> },

  { path: '/usuarios', permission: 'usuarios.gestionar', element: <Usuarios /> },
  { path: '/ubicaciones', permission: 'ubicaciones.gestionar', element: <Ubicaciones /> },
  { path: '/agentes', permission: 'agentes.gestionar', element: <Agentes /> },
  { path: '/configuracion', permission: 'configuracion.gestionar', element: <Configuracion /> },
]

// "/" manda a cada rol a su página principal
function RootRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={HOME_BY_ROLE[user.rol]} replace />
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/no-autorizado" element={<NoAutorizado />} />
        <Route path="/" element={<RootRedirect />} />

        {/* Privadas: exigen sesión y llevan sidebar */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            {APP_ROUTES.map(({ path, permission, element }) => (
              <Route
                key={path}
                path={path}
                element={
                  <ProtectedRoute permission={permission}>{element}</ProtectedRoute>
                }
              />
            ))}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter