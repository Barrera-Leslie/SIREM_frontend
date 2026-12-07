import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Menu } from 'lucide-react'
import Sidebar from './Sidebar'
import { useMediaQuery } from '../../hooks/useMediaQuery'

function DashboardLayout() {

  //true cuando la pantalla es de escritorio (1024px o más, igual que "lg:" de Tailwind)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  //movil y tablet: panel abierto o cerrado
  const [mobileOpen, setMobileOpen] = useState(false)

  //escritorio: menu reducido a icono
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('sidebarCollapsed') === 'true'
    } catch {
      return false
    }
  })

  const toggleCollapsed = () => {
    const next = !collapsed
    setCollapsed(next)
    try {
      localStorage.setItem('sidebarCollapsed', String(next))
    } catch {
      
    }
  }

  //el menu de solo iconos unicamente existe en pantalla grande
  const rail = isDesktop && collapsed

  return (
    <div className="flex min-h-screen bg-fondo">
      {/* Fondo oscuro en movil y tablet cuando se abre el menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Contenedor del sidebar:
          - móvil/tablet: panel fijo que entra y sale por la izquierda
          - escritorio: columna pegada a la pantalla, ancha o angosta */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transition-all duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        <Sidebar rail={rail} onNavigate={() => setMobileOpen(false)} />

        {/*boton flotante (solo escritorio) */}
        <button
          onClick={toggleCollapsed}
          aria-label={collapsed ? 'Expandir menú' : 'Reducir menú'}
          className="absolute -right-3.5 top-7 hidden h-7 w-7 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-600 shadow-sm hover:bg-slate-100 lg:flex"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        {/*barra superior con hamburguesa solo en movil y tablet */}
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menú"
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100"
          >
            <Menu size={22} />
          </button>
          <span className="font-bold text-slate-900">SIREM</span>
        </header>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout