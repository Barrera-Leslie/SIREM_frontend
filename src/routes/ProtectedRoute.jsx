import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function ProtectedRoute({ permission, children }) {
  const { user, can } = useAuth()

  //sin sesion muestrra login
  if (!user) return <Navigate to="/login" replace />

  //con sesion pero sin permiso - no autorizado
  if (permission && !can(permission)) {
    return <Navigate to="/no-autorizado" replace />
  }

  //todo bien: muestrasus hijos
  return children ?? <Outlet />
}

export default ProtectedRoute