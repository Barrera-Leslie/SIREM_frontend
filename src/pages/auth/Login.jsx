import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { HOME_BY_ROLE } from '../../config/roles'

const USUARIOS_DEMO = [
  { nombre: 'Seokjin Admin', rol: 'admin' },
  { nombre: 'Namjoon Técnico', rol: 'tecnico' },
  { nombre: 'Offroad Responsable', rol: 'responsable', areaId: 1 },
  { nombre: 'Daou Docente', rol: 'solicitante' },
]

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const entrar = (usuario) => {
    login(usuario)
    navigate(HOME_BY_ROLE[usuario.rol])
  }

  return (
    <div className="mx-auto mt-20 max-w-sm p-4">
      <h2 className="mb-2 text-2xl font-bold">SIREM</h2>
      <p className="mb-4 text-slate-600">Entrar como:</p>
      {USUARIOS_DEMO.map((u) => (
        <button
          key={u.rol}
          onClick={() => entrar(u)}
          className="mb-2 block w-full rounded-md border border-slate-300 p-3 text-left cursor-pointer"
        >
          {u.nombre} <span className="text-slate-500">({u.rol})</span>
        </button>
      ))}
    </div>
  )
}

export default Login