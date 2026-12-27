import { useState } from 'react'
import { Link } from 'react-router-dom'
import Can from '../components/auth/Can'
import Etiqueta from '../components/ui/Etiqueta'
import { TONOS } from '../components/ui/coloresEstado'
import { useAuth } from '../hooks/useAuth'

const RESUMEN = { registrados: 154, enLinea: 140, sinRespuesta: 3, reportes: 10, reportesHoy: 4, latencia: 34, cambioLatencia: -6 }

const LATENCIA = [
  { hora: '00:00', gateway: 40, internet: 26 },
  { hora: '02:00', gateway: 42, internet: 29 },
  { hora: '04:00', gateway: 39, internet: 25 },
  { hora: '06:00', gateway: 47, internet: 37 },
  { hora: '08:00', gateway: 53, internet: 46 },
  { hora: '10:00', gateway: 50, internet: 41 },
  { hora: '12:00', gateway: 54, internet: 45 },
  { hora: '14:00', gateway: 49, internet: 38 },
  { hora: '16:00', gateway: 47, internet: 39 },
  { hora: '18:00', gateway: 48, internet: 37 },
  { hora: '20:00', gateway: 44, internet: 31 },
  { hora: 'ahora', gateway: 41, internet: 26 },
]

const ALERTAS = ['error', 'error', 'warn', 'ok'].map((tono, id) => ({
  id, tono, titulo: 'PC-LAB3-07 sin respuesta', detalle: '3 comprobaciones fallidas · hace 4 min',
}))

const equipo = (nombre, ubicacion, estado, senal) => ({ nombre, ubicacion, gateway: estado, internet: estado, dns: estado, senal })

const EQUIPOS = [
  equipo('PC-LAB3-07', 'Lab. Cómputo 3', 'Falla', 'hace 4 min'),
  equipo('PC-EDB-02', 'Edificio B · Aula 4', 'OK', 'hace 20 s'),
  equipo('PC-EDB-05', 'Edificio B · Aula 6', 'OK', 'hace 35 s'),
  equipo('SW-BIBLIO-01', 'Biblioteca', 'Lento', 'hace 8 s'),
  equipo('PC-DIR-01', 'Dirección académica', 'OK', 'hace 15 s'),
]

const REPORTES = [
  { estado: 'Pendientes', total: 3, color: 'bg-[#CE2828]' },
  { estado: 'Asignados', total: 4, color: 'bg-[#E1B627]' },
  { estado: 'En atención', total: 5, color: 'bg-[#1E9FE8]' },
  { estado: 'Resueltos hoy', total: 2, color: 'bg-[#2F9F5E]' },
]

const AREAS = [
  { nombre: 'Lab. Cómputo A', total: 9 },
  { nombre: 'Lab. Cómputo C', total: 7 },
  { nombre: 'Laboratorio A', total: 4 },
  { nombre: 'Biblioteca', total: 2 },
  { nombre: 'Laboratorio C', total: 1 },
]

const INCIDENCIAS = ['incidencias.ver_todas', 'incidencias.cola', 'incidencias.ver_area']

function Panel({ titulo, subtitulo, accion, className = '', children }) {
  return (
    <section className={`min-w-0 rounded-xl bg-white p-4 shadow-sm ${className}`}>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900">{titulo}</h3>
          {subtitulo && <p className="text-xs text-slate-500">{subtitulo}</p>}
        </div>
        {accion}
      </div>
      {children}
    </section>
  )
}

const tonoLatencia = (ms) => (ms < 50 ? TONOS.ok : ms < 100 ? TONOS.warn : TONOS.error)



function Tarjeta({ icono, titulo, valor, extra, color = 'text-slate-700', colorIcono = color }) {
  return (
    <article className="rounded-xl bg-white p-4 shadow-sm">
      <span className={`text-xl ${colorIcono}`} aria-hidden="true">{icono}</span>
      <p className="mt-2 text-sm text-slate-500">{titulo}</p>
      <p className={`text-3xl font-bold ${color}`}>
        {valor} {extra && <span className="text-xs font-normal">{extra}</span>}
      </p>
    </article>
  )
}

const Ir = ({ to, children }) => (
  <Link to={to} className="text-sm text-slate-600 hover:underline">{children}</Link>
)


function Dashboard() {
  const { scope, can } = useAuth()
  const [busqueda, setBusqueda] = useState('')

  const texto = busqueda.trim().toLowerCase()
  const equipos = EQUIPOS.filter((e) => `${e.nombre} ${e.ubicacion}`.toLowerCase().includes(texto))

  const totalReportes = REPORTES.reduce((suma, r) => suma + r.total, 0)
  const maxArea = Math.max(...AREAS.map((a) => a.total))
  const verIncidencias = can(INCIDENCIAS)
  const verMonitoreo = can('monitoreo.ver')

  //const link = 'text-sm text-slate-600 hover:underline'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-8 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold">
          {scope === 'area' ? 'Dashboard de mi área' : 'Dashboard general'}
        </h2>
        <p className='text-sm text'>Facultad de Informatica Culiacan</p>
        </div>
    
        <div className='flex flex-wrap gap-2'>
          <input className="min-w-[220px] flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400"
            type='search'
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder='Buscar equipo, IP'
          />
          <button type='button' className='rounded-md px-4 py-2 border border-[#08338f]/30 text-[#08338f] hover:bg-[#EFF0F5]'>Exportar</button>

          <button className="rounded-md bg-[#08338f] px-4 py-2 text-[#EFF0F5] hover:bg-[#08338f]/90">
            <Can permission="dispositivos.editar">
              Nuevo Equipo
            </Can>
          </button>

        </div>
      </div>

      <div className='grid grid-cols-5 gap-4'>
        <Tarjeta icono="" titulo="Dispositivos registrados" valor={RESUMEN.registrados} colorIcono="text-blue-700" />
        <Tarjeta icono="" titulo="En línea" valor={RESUMEN.enLinea} color={TONOS.ok.texto} />
        <Tarjeta icono="" titulo="Sin respuesta" valor={RESUMEN.sinRespuesta} color={TONOS.error.texto} />
        {verIncidencias && (
          <Tarjeta icono="☰" titulo="Reportes abiertos" valor={RESUMEN.reportes} extra={`+${RESUMEN.reportesHoy} hoy`} colorIcono={TONOS.warn.texto} />)}
        <Tarjeta icono="" titulo="Latencia promedio" valor={`${RESUMEN.latencia} ms`} extra={`${RESUMEN.cambioLatencia} ms`} colorIcono={tonoLatencia(RESUMEN.latencia).texto} />
      </div>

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