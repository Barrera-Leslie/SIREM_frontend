import {
  Home, LayoutGrid, Monitor, Activity, MapPin, Bot,
  ClipboardCheck, Inbox, MessageSquare, FilePlus, FileText,
  Wrench, BarChart3, Users, Settings,
} from 'lucide-react'

export const MENU = [
  // Sin sección (parte superior)
  { to: '/inicio', label: 'Inicio', icon: Home, permission: 'inicio.ver' },
  {
    to: '/dashboard',
    label: 'Dashboard',
    labels: { responsable: 'Dashboard de mi área' },
    icon: LayoutGrid,
    permission: 'dashboard.ver',
  },

  // Infraestructura
  {
    to: '/dispositivos',
    label: 'Dispositivos',
    labels: { tecnico: 'Dispositivos (consulta)', responsable: 'Equipos de mi área' },
    icon: Monitor,
    section: 'Infraestructura',
    permission: 'dispositivos.ver',
  },
  { to: '/monitoreo', label: 'Monitoreo', icon: Activity, section: 'Infraestructura', permission: 'monitoreo.ver' },
  { to: '/ubicaciones', label: 'Ubicaciones', icon: MapPin, section: 'Infraestructura', permission: 'ubicaciones.gestionar' },
  { to: '/agentes', label: 'Agentes', icon: Bot, section: 'Infraestructura', permission: 'agentes.gestionar' },

  // Soporte
  { to: '/incidencias/asignadas', label: 'Mis incidencias', icon: ClipboardCheck, section: 'Soporte', permission: 'incidencias.asignadas' },
  { to: '/incidencias/cola', label: 'Cola de incidencias', icon: Inbox, section: 'Soporte', permission: 'incidencias.cola' },
  {
    to: '/incidencias',
    label: 'Reportes e incidencias',
    labels: { responsable: 'Incidencias de mi área' },
    icon: MessageSquare,
    section: 'Soporte',
    permission: ['incidencias.ver_todas', 'incidencias.ver_area'],
    badge: 3, // DEMO: reemplázalo luego por el número real que venga del backend
  },
  {
    to: '/incidencias/nueva',
    label: 'Reportar incidencia',
    labels: { solicitante: 'Nuevo reporte' },
    icon: FilePlus,
    section: 'Soporte',
    permission: 'incidencias.crear',
  },
  { to: '/incidencias/propias', label: 'Mis reportes', icon: FileText, section: 'Soporte', permission: 'incidencias.propias' },
  {
    to: '/mantenimiento',
    label: 'Mantenimiento',
    labels: { responsable: 'Mantenimiento (consulta)' },
    icon: Wrench,
    section: 'Soporte',
    permission: 'mantenimiento.ver',
  },
  {
    to: '/estadisticas',
    label: 'Estadísticas',
    labels: { responsable: 'Estadísticas de mi área' },
    icon: BarChart3,
    section: 'Soporte',
    permission: 'estadisticas.ver',
  },

  // Administración
  { to: '/usuarios', label: 'Usuarios y roles', icon: Users, section: 'Administración', permission: 'usuarios.gestionar' },
  { to: '/configuracion', label: 'Configuración', icon: Settings, section: 'Administración', permission: 'configuracion.gestionar' },
]