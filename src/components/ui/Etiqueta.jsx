import { TONOS } from './coloresEstado'

const TONO_POR_ESTADO = {
    'Activo': 'ok',
    'En linea': 'ok',
    'En línea': 'ok',
    'Sin respuesta': 'error',
    'Sin Internet / DNS': 'error',
    'Degradado': 'warn',
    'No aplica': 'neutral',
    'Sin resultado': 'neutral',
    'OK': 'ok',
    'Falla': 'error',
    'Lento': 'warn',
}

function Etiqueta({ texto, ancho = '' }) {
    const tonoColor = TONOS[TONO_POR_ESTADO[texto] ?? 'neutral']

    return (
        <span className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-1 text-sm ${ancho} ${tonoColor.fondo} ${tonoColor.texto}`}>
            <span className="h-2 w-2 rounded-full bg-current" />
            {texto}
        </span>
    )
}
export default Etiqueta