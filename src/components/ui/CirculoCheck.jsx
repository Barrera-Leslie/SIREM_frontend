//Letras G, I, D
import { TONOS } from './coloresEstado'

const TONO_CHECK = {
    ok: 'ok',
    warn: 'warn',
    fail: 'error'
}

function CirculoCheck({ letra, valor }) {
    const tonoColor = TONOS[TONO_CHECK[valor]]

    return (
        <span className={`grid h-7 w-7 place-items-center rounded-md text-xs font-medium ${tonoColor.fondo} ${tonoColor.texto}`}>
            {letra}
        </span>
    )
}
export default CirculoCheck