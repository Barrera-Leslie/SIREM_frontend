import { useAuth } from '../hooks/useAuth'
import Can from '../components/auth/Can'

function Dispositivos() {
  const { can, scope, user } = useAuth()
  const puedeEditar = can('dispositivos.editar')

  // useEffect(() => {
  //   getDispositivos({ alcance: scope, areaId: user.areaId })
  // }, [])

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {scope === 'area' ? 'Equipos de mi área' : 'Dispositivos'}
        </h2>

        <Can permission="dispositivos.editar">
          <button className="rounded-md bg-blue-600 px-4 py-2 text-white">
            Nuevo dispositivo
          </button>
        </Can>
      </div>

      <table className="w-full bg-white">
        {/* ... filas ... */}
        {/* En cada fila: */}
        {puedeEditar && <button>Editar</button>}
      </table>
    </div>
  )
}

export default Dispositivos