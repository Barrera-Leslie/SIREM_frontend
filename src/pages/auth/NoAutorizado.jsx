import { Link } from 'react-router-dom'

function NoAutorizado() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 text-center">
      <h2 className="mb-2 text-2xl font-bold text-slate-800">
        No tienes permiso para ver esta página
      </h2>
      <p className="mb-6 text-slate-600">
        Tu rol no tiene acceso a esta sección.
      </p>
      <Link
        to="/"
        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Volver al inicio
      </Link>
    </div>
  )
}

export default NoAutorizado