import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'

const COLOR_AVATAR = [
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-violet-500 to-purple-600',
  'from-rose-500 to-pink-600',
  'from-amber-500 to-orange-600',
  'from-cyan-500 to-sky-600'
]

export default function GestionEmpleados() {
  const [searchParams] = useSearchParams()
  const [empleados, setEmpleados] = useState([])
  const [busqueda, setBusqueda] = useState(() => searchParams.get('busqueda') || '')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [toggling, setToggling] = useState(null)

  async function cargar() {
    setCargando(true)
    try {
      const res = await api.get('/empleados')
      setEmpleados(res.data.data)
    } catch (err) {
      setError('No se pudieron cargar los empleados.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => { cargar() }, [])

  async function toggleActivo(emp) {
    setToggling(emp.id_empleado)
    try {
      await api.patch(`/empleados/${emp.id_empleado}/toggle`)
      cargar()
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo actualizar el estado.')
    } finally {
      setToggling(null)
    }
  }

  const q = busqueda.trim().toLowerCase()
  const visibles = empleados.filter(e =>
    !q || (e.nombre || '').toLowerCase().includes(q) || (e.area || '').toLowerCase().includes(q)
  )
  const activos = visibles.filter(e => e.activo).length

  return (
    <div className="space-y-lg">
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-secondary-container to-primary text-on-secondary shadow-md shadow-secondary-container/30">
            <span className="material-symbols-outlined text-xl">badge</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-primary tracking-tight">Gestión de Empleados</h2>
            <p className="text-sm text-on-surface-variant">{activos} de {visibles.length} activo(s)</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none" aria-hidden="true">search</span>
            <input
              className="h-11 w-full sm:w-60 pl-10 pr-3 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Buscar empleado..."
              aria-label="Buscar empleado"
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </div>
          <Link to="/empleados/nuevo" className="flex h-11 items-center justify-center gap-1.5 bg-primary text-on-primary px-5 font-mono text-xs uppercase tracking-widest rounded-xl shadow-lg shadow-primary/25 hover:bg-primary-container hover:shadow-lg hover:shadow-primary/40 hover:scale-[1.02] transition-all active:scale-95">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">add</span> Nuevo
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 text-red-700 p-4 text-sm border border-red-200 rounded-xl animate-fade-in">
          {error}
        </div>
      )}

      {/* Lista */}
      {cargando ? (
        <div className="flex justify-center p-10"><div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" /></div>
      ) : visibles.length === 0 ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-2xl py-16 text-center text-on-surface-variant animate-fade-in">
          <span className="material-symbols-outlined text-5xl block mx-auto text-outline/60" aria-hidden="true">badge</span>
          <p className="mt-3 text-sm">{busqueda ? 'Sin resultados para tu búsqueda.' : 'No hay empleados registrados.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visibles.map((e, i) => (
            <div key={e.id_empleado} className="group rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm hover:shadow-xl hover:-translate-y-0.5 hover:border-primary/40 transition-all duration-200 animate-fade-in-up" style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
              <div className="flex items-center gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${COLOR_AVATAR[i % COLOR_AVATAR.length]} text-white font-bold shadow-md`}>
                  {e.nombre?.charAt(0)?.toUpperCase() || '?'}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-on-surface truncate">{e.nombre}</p>
                  <p className="text-xs text-on-surface-variant truncate">{e.area ? `Área: ${e.area}` : 'Sin área'}</p>
                </div>
                <StatusBadge activo={e.activo} />
              </div>

              <div className="mt-4 space-y-1.5 border-t border-outline-variant/50 pt-3">
                {e.telefono ? (
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">phone</span>
                    <span className="truncate">{e.telefono}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">phone_disabled</span>
                    <span>Sin teléfono</span>
                  </div>
                )}
                {e.email ? (
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">mail</span>
                    <span className="truncate">{e.email}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">mail_off</span>
                    <span>Sin email</span>
                  </div>
                )}
              </div>

              <button
                onClick={() => toggleActivo(e)}
                disabled={toggling === e.id_empleado}
                className={`mt-4 w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-mono uppercase tracking-wider transition-all active:scale-[0.98] disabled:opacity-50 ${
                  e.activo
                    ? 'border border-outline-variant text-error hover:bg-red-50 hover:border-red-200'
                    : 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {e.activo ? 'person_off' : 'check_circle'}
                </span>
                {toggling === e.id_empleado ? 'Procesando...' : (e.activo ? 'Dar de baja' : 'Activar')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}