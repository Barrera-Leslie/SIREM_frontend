import { NavLink } from 'react-router-dom'
import { Cpu, LogOut } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { MENU } from '../../config/menu'

// Agrupa elementos consecutivos que tienen la misma sección
function groupBySection(items) {
  const groups = []
  items.forEach((item) => {
    const name = item.section ?? null
    const last = groups[groups.length - 1]
    if (last && last.name === name) last.items.push(item)
    else groups.push({ name, items: [item] })
  })
  return groups
}

function Sidebar({ rail, onNavigate }) {
  const { user, logout, can } = useAuth()

  const groups = groupBySection(MENU.filter((item) => can(item.permission)))

  const initials = user.nombre
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()

  return (
    <aside className="flex h-full flex-col overflow-hidden bg-white shadow-sombra">
      {/* Logo */}
      <div
        className={`flex items-center ${
          rail ? 'flex-col gap-2 px-2 py-6' : 'gap-3 px-5 py-6'
        }`}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
          <Cpu size={22} />
        </div>
        <span
          className={`font-bold tracking-wide text-slate-900 ${
            rail ? 'text-sm' : 'text-xl'
          }`}
        >
          SIREM
        </span>
      </div>

      {/* Menú */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {groups.map((group, index) => (
          <div key={group.name ?? 'principal'}>
            {/* Título de sección (expandido) o línea divisoria (solo íconos) */}
            {group.name && !rail && (
              <p className="px-3 pb-1 pt-5 text-xs text-slate-500">{group.name}</p>
            )}
            {rail && index > 0 && <hr className="my-3 border-slate-200" />}

            <div className="flex flex-col gap-1">
              {group.items.map((item) => {
                const Icon = item.icon
                const label = item.labels?.[user.rol] ?? item.label

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end
                    onClick={onNavigate}
                    title={rail ? label : undefined}
                    className={({ isActive }) =>
                      `relative flex items-center rounded-lg text-sm transition-colors ${
                        rail
                          ? 'mx-auto h-10 w-10 justify-center'
                          : 'gap-3 px-3 py-2.5'
                      } ${
                        isActive
                          ? 'bg-brand text-white'
                          : 'text-slate-700 hover:bg-brand/10'
                      }`
                    }
                  >
                    <Icon size={20} className="shrink-0" />

                    {!rail && <span className="truncate">{label}</span>}

                    {item.badge > 0 &&
                      (rail ? (
                        <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
                      ) : (
                        <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
                          {item.badge}
                        </span>
                      ))}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Cuenta */}
      <div className="border-t border-slate-200 px-3 py-5">
        {!rail && <p className="px-3 pb-2 text-xs text-slate-500">Cuenta</p>}

        <div
          className={`flex items-center ${
            rail ? 'flex-col gap-2' : 'gap-3 px-3'
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-300 text-sm font-semibold text-white">
            {initials}
          </div>

          {!rail && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900">{user.nombre}</p>
              <p className="truncate text-xs capitalize text-slate-500">{user.rol}</p>
            </div>
          )}

          <button
            onClick={logout}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
            className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar