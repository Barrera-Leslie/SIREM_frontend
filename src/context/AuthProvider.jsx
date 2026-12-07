import { useState } from 'react'
import { AuthContext } from './AuthContext'
import { PERMISSIONS, SCOPE_BY_ROLE } from '../config/permissions'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  // Acepta un permiso ('dispositivos.editar') o varios (['a', 'b']): basta con tener uno
  const can = (permission) => {
    if (!user) return false
    const granted = PERMISSIONS[user.rol] ?? []
    const required = Array.isArray(permission) ? permission : [permission]
    return required.some((p) => granted.includes(p))
  }

  const scope = user ? SCOPE_BY_ROLE[user.rol] : null

  return (
    <AuthContext.Provider value={{ user, login, logout, can, scope }}>
      {children}
    </AuthContext.Provider>
  )
}