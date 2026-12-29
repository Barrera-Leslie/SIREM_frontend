import { useAuth } from '../hooks/useAuth'
import Can from '../components/auth/Can'
import { useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Copy, Pencil } from 'lucide-react'
import Etiqueta from '../components/ui/Etiqueta'


const DEVICES = [
  { id: 1, nombre: 'PC-LAB3-07', tipo: 'Computadora', marca: 'Dell OptiPlex 3080', serie: 'FX2K91', ip: '10.2.3.11', ubicacion: 'Lab. Cómputo 3', areaId: 1, agente: 'Activo', estado: 'Activo' },
  { id: 2, nombre: 'SW-BIBLIO-01', tipo: 'Switch', marca: 'Cisco SG350', serie: 'AB12CD', ip: '10.2.3.12', ubicacion: 'Dirección', areaId: 2, agente: 'No aplica', estado: 'Sin respuesta' },
  { id: 3, nombre: 'IMP-ADM-03', tipo: 'Impresora', marca: 'HP LaserJet M404', serie: 'HP99X1', ip: '10.2.3.13', ubicacion: 'Lab. Cómputo 3', areaId: 1, agente: 'No aplica', estado: 'Degradado' },
]

const COPY = {
  admin: { title: 'Dispositivos', subtitle: 'Inventario de equipos de cómputo y red de la universidad' },
  tecnico: { title: 'Dispositivos', subtitle: 'Consulta del inventario de equipos de cómputo y red' },
  responsable: { title: 'Equipos de mi área', subtitle: 'Equipos asignados a tu área' },
}



////////////////////// paginacion  ////////////////////
  /* function Paginacion(){

  } */

function Dispositivos() {
  const { user, can, scope } = useAuth()
  const [search, setSearch] = useState('')
  const [tipo, setTipo] = useState('')
  const [estado, setEstado] = useState('')
  const [ubicacion, setUbicacion] = useState('')

  const canEdit = can('dispositivos.editar') // solo para el colSpan de la tabla vacía

  const scoped = useMemo(() => {
    if (scope === 'global') return DEVICES                                   // admin, técnico
    if (scope === 'area') return DEVICES.filter((d) => d.areaId === user?.areaId) // responsable
    return []                                                                // solicitante: no aplica
  }, [scope, user])


  const tipos = useMemo(() => [...new Set(scoped.map((d) => d.tipo))], [scoped])
  const ubicaciones = useMemo(() => [...new Set(scoped.map((d) => d.ubicacion))], [scoped])
  const estados = useMemo(() => [...new Set(scoped.map((d) => d.estado))], [scoped])

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return scoped.filter(
      (d) =>
        (!q || d.nombre.toLowerCase().includes(q) || d.ip.includes(q)) &&
        (!tipo || d.tipo === tipo) &&
        (!ubicacion || d.ubicacion === ubicacion) &&
        (!estado || d.estado === estado),
    )
  }, [scoped, search, tipo, ubicacion, estado])

  if (!can('dispositivos.ver')) return <Navigate to="/no-autorizado" replace />

  const copy = COPY[user.rol] ?? COPY.admin
  // useEffect(() => {
  //   getDispositivos({ alcance: scope, areaId: user.areaId })
  // }, [])

  return (
    <div className='flex flex-col gap-4'>

      <section className="mb-4 flex items-center justify-between bg-white p-8 shadow-lg rounded-xl">
        <div>
          <h2 className="text-2xl font-bold">
            {scope === 'area' ? 'Equipos de mi área' : 'Dispositivos'}
          </h2>
          <p className="text-slate-800">{copy.subtitle}</p>
        </div>
        <Can permission="dispositivos.editar">
          <div className='flex gap-5'>
            <button className="rounded-md border  px-4 py-2 border-[#08338f]/30 text-[#08338f] hover:bg-[#EFF0F5]">
              Importar CSV
            </button>
            <button className="rounded-md bg-[#08338f] px-4 py-2 text-[#EFF0F5] hover:bg-[#08338f]/90">
              Nuevo dispositivo
            </button>
          </div>
        </Can>
      </section>

      <div className='overflow-x-auto rounded-xl border border-slate-200 bg-white p-8 shadow-lg'>
        {/* filtros */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar equipo, IP"
            className="min-w-[220px] flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 "
          />

          <FiltroSelect value={tipo} onChange={setTipo} placeholder="Todos los tipos" options={tipos} />
          <FiltroSelect value={ubicacion} onChange={setUbicacion} placeholder="Todas las ubicaciones" options={ubicaciones} />
          <FiltroSelect value={estado} onChange={setEstado} placeholder="Todos los estados" options={estados} />
        </div>

<div className='overflow-x-auto rounded-xl border border-slate-200'>
        <table className='w-full bg-white border-collapse text-left text-sm'>
          {/* ... filas ... */}
          <thead>
            <tr className='border-b border-slate-200 bg-slate-50/70 text-slate-900 font-semibold'>
              <th className='px-4 py-3.5'>Dispositivos</th>
              <th className='px-4 py-3.5'>Tipo</th>
              <th className='px-4 py-3.5'>Marca / Modelo</th>
              <th className='px-4 py-3.5'>IP</th>
              <th className='px-4 py-3.5'>Ubicacion</th>
              <th className='px-4 py-3.5'>Agente</th>
              <th className='px-4 py-3.5'>Estado</th>
              {/* <Can permission="dispositivos.editar"><th className="px-4 py-3" /></Can> */}
            </tr>
          </thead>
          {/* En cada fila: */}
          <tbody className='divide-y divide-slate-300/80 text-slate-800'>
            {rows.map((d) => (
              <tr key={d.id} className="hover:bg-slate-50/80">
                <td className="p-3 py-3 font-semibold">{d.nombre}</td>
                <td className="p-3 py-3">{d.tipo}</td>
                <td className="p-3 py-3">
                  {d.marca}
                  <span className="block text-xs text-slate-400">Serie {d.serie}</span>
                </td>
                <td className="p-3 py-3">{d.ip}</td>
                <td className="p-3 py-3">{d.ubicacion}</td>
                <td className="p-3 py-3">
                  <Etiqueta texto={d.agente} ancho="min-w-[120px]" />
                </td>
                <td className="p-3 py-3">
                  <Etiqueta texto={d.estado} ancho="min-w-[120px]" />
                </td>


                {/* <Can permission="dispositivos.editar">
                  <td className="p-3 py-3">
                    <button aria-label={`Editar ${d.nombre}`} className="text-slate-500 hover:text-slate-900">
                      <Pencil size={16} />
                    </button>
                  </td>
                </Can> */}

              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan={canEdit ? 8 : 7} className="p-6 text-center text-slate-400">
                  No hay equipos para mostrar.
                </td>
              </tr>
            )}
          </tbody>
          {/*    {puedeEditar && <button>Editar</button>} */}
        </table>
        </div>
      </div>
    </div>
  )
}

export default Dispositivos

// Filtro
function FiltroSelect({ value, onChange, placeholder, options }) {
  return (
    <div className='relative w-60'>
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm font-semibold">

      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    </div>
  )
}