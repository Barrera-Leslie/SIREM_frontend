export const ROLES = {
    ADMIN: 'admin',
    TECNICO: 'tecnico',
    RESPONSABLE: 'responsable',
    SOLICITANTE: 'solicitante',
}

//A donde va cada rol despues de inciar sesion
export const HOME_BY_ROLE = {
  admin: '/dashboard',
  tecnico: '/dashboard',
  responsable: '/dashboard',
  solicitante: '/inicio',
}