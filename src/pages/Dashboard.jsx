import Can from '../components/auth/Can'
import { useAuth } from '../hooks/useAuth'

function Dashboard() {
  const { scope } = useAuth()

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">
        {scope === 'area' ? 'Dashboard de mi área' : 'Dashboard general'}
      </h2>

      {/* Todos: estado de equipos */}
      <section>Tarjetas: equipos en línea / fuera de línea</section>

      <Can permission="monitoreo.ver">
        <section>Alertas de conectividad recientes</section>
      </Can>

      <Can permission="incidencias.cola">
        <section>Incidencias sin asignar</section>
      </Can>

      <Can permission="agentes.gestionar">
        <section>Estado de los agentes</section>
      </Can>
    </div>
  )
}

export default Dashboard