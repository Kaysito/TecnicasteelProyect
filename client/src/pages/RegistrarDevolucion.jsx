import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function RegistrarDevolucion() {
  const navigate = useNavigate()
  const [prestamosActivos, setPrestamosActivos] = useState([])
  const [selected, setSelected] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  useEffect(() => {
    api.get('/prestamos?estado=activo')
      .then(res => setPrestamosActivos(res.data.data))
      .catch(() => setError('No se pudieron cargar los préstamos activos.'))
  }, [])

  const seleccionado = prestamosActivos.find(p => String(p.id_prestamo) === String(selected))

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!selected) { setError('Selecciona un préstamo para devolver.'); return }
    setCargando(true)
    try {
      await api.put(`/prestamos/${selected}/devolver`)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al registrar la devolución')
      setCargando(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Devolución</h2>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 space-y-5 rounded-xl animate-fade-in-up" noValidate>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="prestamo-activo" className="font-mono text-xs uppercase text-on-surface-variant">Préstamo a devolver *</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" aria-hidden="true">assignment_return</span>
            <select
              id="prestamo-activo"
              className="w-full h-12 pl-11 pr-4 bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all"
              value={selected}
              onChange={e => { setSelected(e.target.value); setError('') }}
              required
            >
              <option value="">Seleccionar préstamo activo...</option>
              {prestamosActivos.map(p => (
                <option key={p.id_prestamo} value={p.id_prestamo}>
                  #{p.id_prestamo} - {p.herramienta_nombre} → {p.empleado_nombre} ({new Date(p.fecha_prestamo).toLocaleDateString()})
                </option>
              ))}
            </select>
          </div>
          {prestamosActivos.length === 0 && !error && (
            <p className="text-xs text-on-surface-variant">No hay préstamos activos en este momento.</p>
          )}
        </div>

        {seleccionado && (
          <div className="bg-surface-container rounded-lg p-4 space-y-1 animate-fade-in">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Herramienta</span>
              <strong>{seleccionado.herramienta_nombre}</strong>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Empleado</span>
              <strong>{seleccionado.empleado_nombre}</strong>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Dev. esperada</span>
              <strong>{new Date(seleccionado.fecha_devolucion_esperada).toLocaleString()}</strong>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2 justify-end">
          <button type="button" className="border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all" onClick={() => navigate('/dashboard')}>Cancelar</button>
          <button
            type="submit"
            disabled={cargando}
            className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all active:scale-95 disabled:opacity-60"
          >
            {cargando ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                Registrando...
              </>
            ) : (
              <>
                Registrar Devolución
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}