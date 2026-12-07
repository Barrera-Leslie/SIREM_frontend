import { useAuth } from '../../hooks/useAuth'

function Can({ permission, children, fallback = null }) {
  const { can } = useAuth()
  return can(permission) ? children : fallback
}

export default Can