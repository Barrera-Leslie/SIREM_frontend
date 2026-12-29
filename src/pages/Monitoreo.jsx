import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Can from '../components/auth/Can'
import Etiqueta from '../components/ui/Etiqueta'
import CirculoCheck from '../components/ui/CirculoCheck'


const AREAS = [
    { id: 1, nombre: 'Laboratorio A' },
    { id: 2, nombre: 'Laboratorio B' },
    { id: 3, nombre: 'Laboratorio C' },
]

const EQUIPOS = [
    { id: 1, nombre: 'PC-LAB3-07', ubicacion: 'Lab. Cómputo 3', ip: '10.2.3.17', areaId: 1, estado: 'Sin resultado', checks: { g: 'fail', i: 'fail', d: 'fail' }, latencia: null, senal: 'Hace 4 min' },
    { id: 2, nombre: 'PC-LAB3-07', ubicacion: 'Lab. Cómputo 3', ip: '10.2.3.17', areaId: 1, estado: 'Sin Internet / DNS', checks: { g: 'ok', i: 'fail', d: 'fail' }, latencia: null, senal: 'Hace 4 min' },
    { id: 3, nombre: 'PC-LAB3-07', ubicacion: 'Lab. Cómputo 3', ip: '10.2.3.17', areaId: 1, estado: 'Sin Internet / DNS', checks: { g: 'fail', i: 'warn', d: 'ok' }, latencia: null, senal: 'Hace 4 min' },
    { id: 4, nombre: 'PC-LAB3-07', ubicacion: 'Lab. Cómputo 3', ip: '10.2.3.17', areaId: 1, estado: 'Degradado', checks: { g: 'ok', i: 'ok', d: 'ok' }, latencia: null, senal: 'Hace 4 min' },
    { id: 5, nombre: 'PC-LAB3-07', ubicacion: 'Lab. Cómputo 3', ip: '10.2.3.17', areaId: 1, estado: 'En linea', checks: { g: 'ok', i: 'ok', d: 'ok' }, latencia: null, senal: 'Hace 4 min' },
    
]

const HISTORIAL = [
    { color: 'bg-red-500', texto: 'Alerta generada', hace: 'hace 18 min' },
    { color: 'bg-yellow-500', texto: '3 comprobaciones consecutivas fallidas', hace: 'hace 21 min' },
    { color: 'bg-green-500', texto: 'Última comprobación correcta', hace: 'hace 25 min' },
]

const PUNTOS_GRAFICA = '0,40 20,28 40,35 60,12 80,30 100,22 120,25 140,8 160,20 180,30 200,15 220,24 240,28 260,10 280,26 300,18'


const TEXTO_GATEWAY = { ok: 'Responde', warn: 'Lento', fail: 'Sin respuesta' }
const TEXTO_INTERNET = { ok: 'Con acceso', warn: 'Intermitente', fail: 'Sin acceso' }
const TEXTO_DNS = { ok: 'Correcta', warn: 'Lenta', fail: 'Falla' }

const BOTONES_FILTRO = [
    { key: 'todos', nombre: 'Todos' },
    { key: 'En linea', nombre: 'En linea' },
    { key: 'Degradado', nombre: 'Degradado' },
    { key: 'Sin Internet / DNS', nombre: 'Con falla' },
]



function Tarjeta({ titulo, valor }) {
    return (
        <div className="rounded-lg border border-slate-200 p-3 shadow-sm">
            <p className="text-xs text-slate-500">{titulo}</p>
            <p className="font-semibold text-slate-900">{valor}</p>
        </div>
    )
}

function Monitoreo() {
    const { user, can, scope } = useAuth()

    const [busqueda, setbusqueda] = useState('')
    const [area, setArea] = useState('')
    const [equipoSelecionado, setequipoSelecionado] = useState(null)
    const [pestana, setPestana] = useState('todos')

    const conectado = true
    const horaActual = new Date().toLocaleTimeString('es-MX', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    })

    if (!can('monitoreo.ver')) return <Navigate to="/no-autorizado" replace />

    let equiposPermitidos = []
    if (scope === 'global') {
        equiposPermitidos = EQUIPOS
    }
    if (scope === 'area') {
        equiposPermitidos = EQUIPOS.filter((equipo) => equipo.areaId === user.areaId) // responsable: solo su área
    }

    //buscador
    const texto = busqueda.trim().toLocaleLowerCase()
    const equiposFiltrados = equiposPermitidos.filter((equipo) => {
        const coincideTexto = texto === '' || equipo.nombre.toLowerCase().includes(texto) || equipo.ip.includes(texto)
        const coincideArea = area === '' || equipo.areaId === Number(area)
        return coincideTexto && coincideArea
    })

    //pestaña de area elegida
    let buscarEquipo = equiposFiltrados
    if (pestana !== 'todos') {
        buscarEquipo = equiposFiltrados.filter((equipo) => equipo.estado === pestana)
    }

    const total_equipos = (key) => {
        if (key === 'todos') return equiposFiltrados.length
        return equiposFiltrados.filter((equipo) => equipo.estado === key).length
    }

    return (
        <div className='flex flex-col gap-4'>
            {/* cabecera */}
            <div className="mb-4 flex items-center justify-between bg-white p-8 shadow-lg rounded-xl">
                <div>
                    <h2 className='text-2xl font-bold'>
                        {scope === 'area' ? 'Monitoreo de mi area' : 'Monitoreo de conetividad'}
                    </h2>

                    <p className="flex items-center gap-2 text-slate-600">
                        {/* punto verde de conexion */}
                        <span className={`inline-block h-2 w-2 rounded-full ${conectado ? 'animate-pulse bg-green-500' : 'bg-red-500'}`} />
                        <span className={conectado ? 'font-medium text-green-600' : 'font-medium text-red-600'}>
                            {conectado ? 'En vivo' : 'Desconectado'}
                        </span>
                        · comprobaciones cada 60 s · actualizado {horaActual}
                    </p>
                </div>

                <div className='flex flex-wrap gap-5'>
                    <input
                        className='w-64 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none'
                        placeholder="Buscar equipo, IP"
                        value={busqueda}
                        onChange={((e) => setbusqueda(e.target.value))}

                    />
                    {scope === 'global' && (
                        <select
                            className="rounded-md border border-slate-300 px-4 py-2 text-sm"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}>

                            <option value="">Todas las áreas</option>
                            {AREAS.map((a) => (
                                <option key={a.id} value={a.id}>{a.nombre}</option>
                            ))}
                        </select>
                    )}
                </div>
            </div>

            <div className='grid gap-4 lg:grid-cols-[1fr_360px]'>
                {/* tabla */}
                <section className='rounded-xl border border-slate-200 bg-white p-6 shadow-lg'>
                    <h2 className='mb-4 font-semibold text-slate-900'>
                        Equipos monitoreados
                    </h2>

                    <div className='mb-4 inline-flex overflow-hidden rounded-lg border border-slate-300 text-sm'>
                        {/* pestañas botones al principio de la tabla */}
                        {BOTONES_FILTRO.map((filtro) => (
                            <BotonesFiltro
                            key={filtro.key}
                            nombre={filtro.nombre}
                            total={total_equipos(filtro.key)}
                            activo={pestana == filtro.key}
                            onClick={()=> setPestana(filtro.key)}
                            />
                        ))}
                    </div>
                    
                    <div className='overflow-x-auto rounded-xl border border-slate-200'>
                    <table className='w-full bg-white border-collapse text-left text-sm'>
                        <thead>
                            <tr className='border-b border-slate-200 bg-slate-50/70 text-slate-900 font-semibold'>
                                <th className='p-3'>Equipo</th>
                                <th className='p-3'>Estado</th>
                                <th className='p-3'>Comprobaciones</th>
                                <th className='p-3'>Latencia</th>
                                <th className='p-3'>Ultima señal</th>
                            </tr>
                        </thead>

                        <tbody className='divide-y divide-slate-200/80'>
                            {buscarEquipo.map((equipo) => (
                                <tr key={equipo.id} onClick={() => setequipoSelecionado(equipo)}
                                    className='cursor-pointer border-b border-slate-100 hover:bg-slate-50'>
                                    <td className='p-3 py-3'>
                                        <p className='font-semibold'>{equipo.nombre}</p>
                                        <p className='text-xs text-slate-600'>{equipo.ubicacion}</p>
                                    </td>

                                    <td className='p-3 py-3'>
                                        <Etiqueta texto={equipo.estado} />
                                    </td>

                                    <td className='p-3 py-3'>
                                        <div className="flex gap-2">
                                            <CirculoCheck letra="G" valor={equipo.checks.g} />
                                            <CirculoCheck letra="I" valor={equipo.checks.i} />
                                            <CirculoCheck letra="D" valor={equipo.checks.d} />
                                        </div>
                                    </td>

                                    <td className="p-3 py-3 text-slate-600">{equipo.latencia || '---'}</td>
                                    <td className="p-3 py-3 text-slate-600">{equipo.senal}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    </div>
                </section>

                {/* tabla de lado derecho */}
                {equipoSelecionado && (
                    <aside className='flex flex-col gap-6 p-6 rounded-xl bg-white shadow-lg '>
                        <div>
                            <h2 className='text-lg font-bold text-slate-900'>{equipoSelecionado.nombre}</h2>
                            <p className='mt-0.5 text-sm text-slate-900'>{equipoSelecionado.ubicacion} · {equipoSelecionado.ip}</p>
                        </div>
                        {/* cuadro de tarjetas que estan a un lado */}

                        <section className='grid grid-cols-2 gap-3'>
                            <Tarjeta titulo="Gateway" valor={TEXTO_GATEWAY[equipoSelecionado.checks.g]} />
                            <Tarjeta titulo="Internet HTTP" valor={TEXTO_INTERNET[equipoSelecionado.checks.i]} />
                            <Tarjeta titulo="Resolucion DNS" valor={TEXTO_DNS[equipoSelecionado.checks.d]} />
                            <Tarjeta titulo="Latencia" valor={equipoSelecionado.latencia || '------'} />
                        </section>

                        {/* grafica */}
                        <section>
                            <h3 className="mb-3 font-bold text-slate-900">Latencia - 24 h</h3>
                            <svg viewBox="0 0 300 50" className="h-14 w-full">
                                <line x1="0" y1="48" x2="300" y2="48" stroke='#d1d5db' strokeWidth="1" />
                                <polyline points={PUNTOS_GRAFICA} fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinejoin="round"
                                    strokeLinecap="round" />
                            </svg>
                        </section>

                        {/* historial */}
                        <section>
                            <h3 className="mb-4 font-bold text-slate-900">Historial reciente</h3>
                            <ul className="flex flex-col gap-3">
                                {HISTORIAL.map((item) => (
                                    <li key={item.texto} className=" flex gap-3">
                                        <span className="relative left-[4.5px] top-3 h-full w-px bg-slate-200"
                                            aria-hidden="true"
                                        />
                                        <span
                                            className={`relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`}
                                        />
                                        <div>
                                            <p className="text-sm font-medium text-slate-800 leading-tight">{item.texto}</p>
                                            <p className="text-xs text-slate-500">{item.hace}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                        {/* botones */}
                        <div className='flex flex-wrap items-center pt-1 gap-3'>
                            <Can permission={"incidencias.gestionar"}>
                                <button className='rounded-lg bg-green-500 px-4 py-2 text-sm text-white font-medium hover:bg-green-800 transition-colors'>
                                    Crear Reporte
                                </button>
                            </Can>

                            {/* <Can permission="monitoreo.forzar"> */}
                            <button className='rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50'>
                                Forzar comprobación
                            </button>
                            {/* </Can> */}
                        </div>
                    </aside>
                )}
            </div>
        </div>
    )
}
export default Monitoreo

function BotonesFiltro({nombre, total, activo, onClick}) {
    return(
        <button
            type="button"
            onClick={onClick}
            className={`px-4 py-3 text-sm border-r border-slate-300 last:border-r-0 ${
                activo
                    ? 'bg-indigo-100/80 font-semibold text-blue-700'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
        >
        {nombre} <span className='font-bold'>{total}</span>
        </button>
    )

}







