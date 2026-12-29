import { useState } from 'react'
import Can from '../components/auth/Can'
import { useAuth } from '../hooks/useAuth'
import FiltroSelect from '../components/ui/FiltroSelect'
import { TONOS } from '../components/ui/coloresEstado'

const TIPOS = ['Laboratorio', 'Aula', 'Oficina']

const UBICACIONES = [
  { id: 1, nombre: 'Laboratorio Cómputo 3', edificio: 'Edificio B', responsable: 'Mtro. Ricardo Soto', tipo: 'Laboratorio', equipos: 24, disponibilidad: 88, incidencias: 5 },
  { id: 2, nombre: 'Laboratorio Cómputo 3', edificio: 'Edificio B', responsable: 'Mtro. Ricardo Soto', tipo: 'Laboratorio', equipos: 30, disponibilidad: 98, incidencias: 0 },
  { id: 3, nombre: 'Laboratorio Cómputo 3', edificio: 'Edificio B', responsable: 'Mtro. Ricardo Soto', tipo: 'Laboratorio', equipos: 18, disponibilidad: 71, incidencias: 7 },
  { id: 4, nombre: 'Laboratorio Cómputo 3', edificio: 'Edificio B', responsable: 'Mtro. Ricardo Soto', tipo: 'Laboratorio', equipos: 50, disponibilidad: 98, incidencias: 0 },
  { id: 5, nombre: 'Laboratorio Cómputo 3', edificio: 'Edificio B', responsable: 'Mtro. Ricardo Soto', tipo: 'Laboratorio', equipos: 18, disponibilidad: 71, incidencias: 7 },

]

const tono = (d) => TONOS[d >= 95 ? 'ok' : d >= 80 ? 'warn' : 'error']

function Dato({ valor, texto }) {
  return (
    <p className="space-y-1">
      <b className="block text-xl text-slate-900">{valor}</b>
      <span className="block">{texto}</span>
    </p>
  )
}

export default function Ubicaciones() {
  const { scope, can } = useAuth()

  const [busqueda, setBusqueda] = useState('')
  const [tipo, setTipo] = useState('')

  const filtrado = UBICACIONES.filter((ubicacion) => {
    const datos = `${ubicacion.nombre} ${ubicacion.edificio} ${ubicacion.responsable}`.toLowerCase()
    const textoBuscado = busqueda.trim().toLowerCase()
    const coincideTexto = datos.includes(textoBuscado)
    const coincideTipo = tipo === '' || ubicacion.tipo === tipo
    return coincideTexto && coincideTipo
  })

  const totalEquipos = UBICACIONES.reduce((suma, u) => suma + u.equipos, 0)
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-8 shadow-lg">
        <div>
          <h1 className='text-xl font-bold'>Ubicaciones</h1>
          <p className='text-sm text-slate-600'>{UBICACIONES.length} Ubicaciones * {totalEquipos} dispositivos asignados</p>
        </div>

        <div className='flex flex-wrap gap-2'>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar ubicación, edificio, responsable"
            className="w-full sm:w-80 rounded-lg border border-slate-200 px-3 text-sm"
          />
          {/* FILTRO */}
          <FiltroSelect value={tipo} onChange={setTipo} placeholder="Todos los tipos" options={TIPOS} />

          <Can permission="ubicaciones.gestionar">
            <button className='rounded-lg bg-blue-600 px-4 py-2 text-sm text-white'>+ Nueva ubicacion</button>
          </Can>
        </div>
      </div>

      {/* //tarjetas */}
      <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {filtrado.map((ubicacion) => <Tarjeta key={ubicacion.id} ubicacion={ubicacion} />)}
      </div>
    </div>
  )
}

function Tarjeta({ ubicacion }) {
  const color = tono(ubicacion.disponibilidad)

  return (
    <article className={`rounded-md border-2 bg-white p-5 shadow-lg ${color.borde}`}>
      <h3 className='font-semibold py-2'>{ubicacion.nombre}</h3>
      <p className='text-xs text-slate-800'>{ubicacion.edificio} · {ubicacion.responsable}</p>

      <div className="py-8 grid grid-cols-3 gap-2 text-xs text-slate-800">
        <Dato valor={ubicacion.equipos} texto="Equipos" />
        <Dato valor={`${ubicacion.disponibilidad}%`} texto="Disponibilidad" />
        <Dato valor={ubicacion.incidencias} texto="Incidencias" />
      </div>

      <div className="h-3 rounded-full bg-slate-200">
        <div className={`h-full rounded-full ${color.barra}`} style={{ width: `${ubicacion.disponibilidad}%` }} />
      </div>

      <div className='mt-4 flex justify-between text-xs py-2 text-slate-800'>
        <span>{ubicacion.tipo}</span>
        <button type="button" className="text-[#C49E0D]">Ver equipos</button>
      </div>
    </article>
  )
}