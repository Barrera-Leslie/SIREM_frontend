import { useAuth } from '../../hooks/useAuth'
import Can from '../../components/auth/Can'

const TITULOS = {
  todas: 'Incidencias',
  cola: 'Cola de incidencias',
  asignadas: 'Mis incidencias',
  propias: 'Mis reportes',
}

function Incidencias({ vista = 'todas' }) {
  const { scope } = useAuth()

  // useEffect(() => {
  //   getIncidencias({ vista, alcance: scope })
  // }, [vista, scope])

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold">
        {scope === 'area' ? 'Incidencias de mi área' : TITULOS[vista]}
      </h2>

      {/* lista de incidencias */}

      {/* Solo quien gestiona puede asignar o cambiar estado */}
      <Can permission="incidencias.gestionar">
        <button>Asignarme</button>
      </Can>
    </div>
  )
}

export default Incidencias