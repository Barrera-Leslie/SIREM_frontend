import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Can from '../components/auth/Can'
import { TONOS } from '../components/ui/coloresEstado'
import { useAuth } from '../hooks/useAuth'


import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea,
  Area,
} from 'recharts'
import Etiqueta from '../components/ui/Etiqueta'


const SERIE_INICIAL = [
  { hora: '00:00', gateway: 40, internet: 26 },
  { hora: '02:00', gateway: 42, internet: 29 },
  { hora: '04:00', gateway: 39, internet: 25 },
  { hora: '06:00', gateway: 47, internet: 37 },
  { hora: '07:00', gateway: 53, internet: 46 },
  { hora: '08:00', gateway: 50, internet: 41 },
  { hora: '10:00', gateway: 54, internet: 45 },
  { hora: '12:00', gateway: 49, internet: 38 },
  { hora: '14:00', gateway: 47, internet: 39 },
  { hora: '16:00', gateway: 48, internet: 37 },
  { hora: '18:00', gateway: 44, internet: 31 },
  { hora: 'ahora', gateway: 41, internet: 26 },
]

const RESUMEN = {
  registrados: 154,
  enLinea: 140,
  sinRespuesta: 3,
  reportes: 10,
  reportesHoy: 4,
  latencia: 34,
  cambioLatencia: -6,
}

//const MAX_PUNTOS = 24

const ALERTA_INICIAL = {
  inicio: '06:00',
  fin: '08:00',
  etiqueta: 'Falla de DNS - Edificio B',
}

const ALERTAS = ['error', 'error', 'warn', 'ok'].map((tono, id) => ({
  id,
  tono,
  titulo: 'PC-LAB3-07 sin respuesta',
  detalle: '3 comprobaciones fallidas · hace 4 min',
}))

const equipo = (id, nombre, ubicacion, estado, senal) => ({
  id,
  nombre,
  ubicacion,
  gateway: estado,
  internet: estado,
  dns: estado,
  senal,
})

const EQUIPOS = [
  equipo('1', 'PC-LAB3-07', 'Lab. Cómputo 3', 'Falla', 'hace 4 min'),
  equipo('2', 'PC-EDB-02', 'Edificio B · Aula 4', 'OK', 'hace 20 s'),
  equipo('3', 'PC-EDB-05', 'Edificio B · Aula 6', 'OK', 'hace 35 s'),
  equipo('4', 'SW-BIBLIO-01', 'Biblioteca', 'Lento', 'hace 8 s'),
  equipo('5', 'PC-DIR-01', 'Dirección académica', 'OK', 'hace 15 s'),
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

const COLUMNAS = ['Equipo', 'Ubicación', 'Gateway', 'Internet', 'DNS', 'Última señal']

const INCIDENCIAS = ['incidencias.ver_todas', 'incidencias.cola', 'incidencias.ver_area']

function Panel({ titulo, subtitulo, accion, className = '', children }) {
  return (
    <section className={`min-w-0 rounded-xl bg-white p-5 shadow-lg ${className}`}>
      <div className="mb-8 flex items-start justify-between gap-2">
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
  const [serie, setSerie] = useState(SERIE_INICIAL)
  const [alertaActiva] = useState(ALERTA_INICIAL)
  const [ultimaActualizacion, setUltimaActualizacion] = useState('ahora')


  const texto = busqueda.trim().toLowerCase()

  const maxArea = Math.max(...AREAS.map((a) => a.total))
  const verMonitoreo = can('monitoreo.ver')

  const puntos = (valores, ancho = 440, alto = 80) => {
    const max = Math.max(...valores, 1)
    const paso = valores.length > 1 ? ancho / (valores.length - 1) : 0
    return valores
      .map((v, i) => `${(i * paso).toFixed(1)},${(alto - (v / max) * (alto - 8) - 4).toFixed(1)}`)
      .join(' ')
  }



  // este usa el tiempo real
  /* useEffect(() => {
    const timer = setInterval(() => {
      if (document.hidden) return

      const ahora = new Date().toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }) */


  /* setSerie((prev) => {
    const base = prev[prev.length - 1] ?? { gateway: 42, internet: 30 }
    const siguiente = {
      hora: ahora,
      gateway: Math.max(22, Math.min(78, base.gateway + Math.round((Math.random() - 0.5) * 8))),
      internet: Math.max(20, Math.min(70, base.internet + Math.round((Math.random() - 0.5) * 8))),
    }
    return [...prev.slice(-(MAX_PUNTOS - 1)), siguiente]
  })
  setUltimaActualizacion(ahora)
}, 5000)

return () => clearInterval(timer)
  }, []) */

  const equipos = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    if (!texto) return EQUIPOS
    return EQUIPOS.filter((e) => `${e.nombre} ${e.ubicacion}`.toLowerCase().includes(texto))
  }, [busqueda])

  const totalReportes = REPORTES.reduce((suma, r) => suma + r.total, 0)
  const verIncidencias = can(INCIDENCIAS)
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

          <Can permission="dispositivos.editar">
            <button
              type="button"
              onClick={() => {/* abrir modal de nuevo equipo */ }}
              className="rounded-md bg-[#08338f] px-4 py-2 text-[#EFF0F5] hover:bg-[#08338f]/90"
            >
              Nuevo Equipo
            </button>
          </Can>

        </div>
      </div>



      {/* Todos: estado de equipos */}
      <section> {/*Tarjetas: equipos en línea / fuera de línea  */}</section>
      <div className='grid grid-cols-5 gap-4'>
        <Tarjeta icono="" titulo="Dispositivos registrados" valor={RESUMEN.registrados} colorIcono="text-blue-700" />
        <Tarjeta icono="" titulo="En línea" valor={RESUMEN.enLinea} color={TONOS.ok.texto} />
        <Tarjeta icono="" titulo="Sin respuesta" valor={RESUMEN.sinRespuesta} color={TONOS.error.texto} />
        {verIncidencias && (
          <Tarjeta icono="☰" titulo="Reportes abiertos" valor={RESUMEN.reportes} extra={`+${RESUMEN.reportesHoy} hoy`} colorIcono={TONOS.warn.texto} />)}
        <Tarjeta icono="" titulo="Latencia promedio" valor={`${RESUMEN.latencia} ms`} extra={`${RESUMEN.cambioLatencia} ms`} colorIcono={tonoLatencia(RESUMEN.latencia).texto} />
      </div>

      <Can permission="monitoreo.ver">
        <section>Alertas de conectividad recientes</section>
        {/* //Grafica */}
        <div className='grid gap-4 xl:grid-cols-3'>
          <Panel titulo="Latencia (ultimas 24 h)" className='xl:col-span-2'>
            <GraficaLatencia
              data={serie}
              alerta={alertaActiva}
              ultimaActualizacion={ultimaActualizacion}
            />
          </Panel>

          {/* Alertas recientes */}
          <Panel titulo="Alertas recientes" accion={<Ir to="/monitoreo">Ver todas</Ir>}>
            <div className='space-y-2'>
              {ALERTAS.map((alerta) => (
                <div key={alerta.id} className={`rounded-lg border p-2 ${TONOS[alerta.tono].fondo} ${TONOS[alerta.tono].borde}`}>
                  <p>{alerta.titulo}</p>
                  <p>{alerta.detalle}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </Can>

      {/* Tabla de Equipos que requieren atencion */}
      <section className='grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'>
        {/* Tabla */}
        <Panel titulo="Equipos que requieren atencion" accion={<Ir to="/monitoreo">Ir a monitoreo</Ir>}>
          <div className='overflow-x-auto'>
            <table className='w-full text-left text-sm'>
              <thead className='border-b-3 border-slate-900 text-slate-500'>
                <tr>
                  {COLUMNAS.map((columnas) => (
                    <th key={columnas} scope='col' className='py-2 pr-4 font-medium'>
                      {columnas}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className='divide-y divide-slate-300'>
                {EQUIPOS.map((equipo) => (
                  <tr key={equipo.nombre}>
                    <td className='py-5.5 pr-4 font-bold'>{equipo.nombre}</td>
                    <td className='pr-4'>{equipo.ubicacion}</td>
                    <td className='pr-4'><Etiqueta texto={equipo.gateway}></Etiqueta></td>
                    <td className='pr-4'><Etiqueta texto={equipo.internet}></Etiqueta></td>
                    <td className='pr-4'><Etiqueta texto={equipo.dns}></Etiqueta></td>
                    <td className='pr-4'>{equipo.senal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        {/* reportes */}
        <Panel titulo="Reportes por estado">
          <div className="flex h-8 overflow-hidden rounded-full">
            {REPORTES.map((reporte) => (
              <div key={reporte.estado} className={reporte.color} style={{ flexGrow: reporte.total }} />
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-8 text-sm text-slate-900">
            {REPORTES.map((reporte) => (
              <p key={reporte.estado} className="flex items-center gap-1">
                <span className={`h-2 w-2 rounded-full ${reporte.color}`} />
                {reporte.total} {reporte.estado}
              </p>
            ))}
          </div>

          <h2 className="mb-8 mt-8 font-semibold">Incidencias por área</h2>
          {AREAS.map((area) => (
            <div key={area.nombre} className="mb-4 flex items-center gap-4">
              <span className="w-32">{area.nombre}</span>
              <div className="h-3 flex-1 rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-blue-800" style={{ width: `${(area.total / maxArea) * 100}%` }} />
              </div>
              <span>{area.total}</span>
            </div>
          ))}

        </Panel>

      </section>


      <Can permission="incidencias.cola">
        <section>Incidencias sin asignar</section>
        <div>

        </div>
      </Can>

      <Can permission="agentes.gestionar">
        <section>Estado de los agentes</section>
      </Can>
    </div>
  )
}

export default Dashboard

// grafica en tiempo real
export function GraficaLatencia({ data, alerta, ultimaActualizacion }) {
  return (
    <div className='space-y-5'>
      <div className='h-60 w-full'>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 14, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#e2e8f0" />
            <XAxis
              dataKey="hora"
              interval="preserveStartEnd"
              minTickGap={45}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              orientation="right"
              domain={[20, 80]}
              ticks={[20, 40, 60, 80]}
              unit=" ms"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip
              formatter={(value, name) => [`${value} ms`, name]}
              labelFormatter={(label) => `Hora: ${label}`}
            />

            {alerta && (
              <ReferenceArea
                x1={alerta.inicio}
                x2={alerta.fin}
                fill="#CE2828"
                fillOpacity={0.22}
                label={{
                  value: alerta.etiqueta,
                  position: 'insideTop',
                  fill: '#b91c1c',
                  fontSize: 12,
                }}
              />
            )}

            <Line
              type="linear"
              dataKey="gateway"
              name="Gateway"
              stroke="#2563eb"
              strokeWidth={1.75}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="linear"
              dataKey="internet"
              name="Internet (HTTPS)"
              stroke="#ca8a04"
              strokeWidth={1.75}
              strokeDasharray="4 3"
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 bg-blue-600" />
            Gateway
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3.5 border-t-2 border-dashed border-yellow-600" />
            Internet (HTTPS)
          </span>
          {alerta && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-[#CE2828]/25" />
              Zona sombreada: Alerta activa
            </span>
          )}
        </div>
        {ultimaActualizacion && (
          <span className="text-slate-400">Actualizado: {ultimaActualizacion}</span>
        )}
      </div>
    </div>
  )
}