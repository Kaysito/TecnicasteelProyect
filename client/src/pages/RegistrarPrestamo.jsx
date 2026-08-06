import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import api from '../services/api'

const PLAZOS = [
  { dias: 1, label: '1 día' },
  { dias: 3, label: '3 días' },
  { dias: 7, label: '7 días' },
  { dias: 15, label: '15 días' }
]

function pad(n) { return String(n).padStart(2, '0') }

function toLocalISO(fecha) {
  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}T${pad(fecha.getHours())}:${pad(fecha.getMinutes())}`
}

export default function RegistrarPrestamo() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const herramientaInicial = searchParams.get('herramienta') || ''
  const [herramientas, setHerramientas] = useState([])
  const [empleados, setEmpleados] = useState([])
  const [cargandoHerramientas, setCargandoHerramientas] = useState(true)
  const [cargandoEmpleados, setCargandoEmpleados] = useState(true)
  const [step, setStep] = useState(herramientaInicial ? 2 : 1)
  const [form, setForm] = useState({
    id_herramienta: herramientaInicial,
    id_empleado: '',
    fecha_devolucion_esperada: '',
    notas: ''
  })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const fechaPrestamo = new Date()

  function cargarHerramientas() {
    setCargandoHerramientas(true)
    api.get('/herramientas?estado=disponible')
      .then(res => setHerramientas(res.data.data || res.data))
      .catch(() => setError('No se pudieron cargar las herramientas disponibles.'))
      .finally(() => setCargandoHerramientas(false))
  }

  function cargarEmpleados() {
    setCargandoEmpleados(true)
    api.get('/empleados')
      .then(res => setEmpleados(res.data.data || res.data))
      .catch(() => setError('No se pudieron cargar los empleados.'))
      .finally(() => setCargandoEmpleados(false))
  }

  useEffect(() => {
    cargarHerramientas()
    cargarEmpleados()
  }, [])

  const herramientaSeleccionada = herramientas.find(h => String(h.id_herramienta) === String(form.id_herramienta))

  function aplicarPlazo(dias) {
    const fecha = new Date()
    fecha.setDate(fecha.getDate() + dias)
    setForm({ ...form, fecha_devolucion_esperada: toLocalISO(fecha) })
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!form.id_herramienta) { setError('Selecciona una herramienta para continuar.'); setStep(1); return }
    if (!form.id_empleado) { setError('Selecciona el empleado responsable.'); setStep(2); return }
    if (!form.fecha_devolucion_esperada) { setError('Indica la fecha esperada de devolución.'); setStep(3); return }

    const fechaDev = new Date(form.fecha_devolucion_esperada)
    if (isNaN(fechaDev.getTime())) { setError('La fecha de devolución no es válida.'); setStep(3); return }

    setCargando(true)
    try {
      await api.post('/prestamos', {
        id_herramienta: Number(form.id_herramienta),
        id_empleado: Number(form.id_empleado),
        fecha_prestamo: fechaPrestamo.toISOString(),
        fecha_devolucion_esperada: form.fecha_devolucion_esperada,
        notas: form.notas
      })
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al registrar el préstamo')
      setCargando(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Préstamo</h2>

      <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6" role="list" aria-label="Progreso del registro">
        {['Herramienta', 'Empleado', 'Confirmar'].map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-1.5 relative" role="listitem">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 transition-all duration-300 ${
              step >= i + 1
                ? 'bg-primary text-on-primary scale-110'
                : 'bg-surface-container-highest text-on-surface-variant border-2 border-outline-variant'
            }`}>
              {step > i + 1 ? <span className="material-symbols-outlined text-[20px]" aria-hidden="true">check</span> : i + 1}
            </div>
            <span className={`font-mono text-[11px] uppercase transition-colors ${step >= i + 1 ? 'text-primary' : 'text-on-surface-variant'}`}>{label}</span>
            {i < 2 && (
              <div className={`absolute top-5 left-1/2 w-full h-0.5 hidden md:block ${step > i + 1 ? 'bg-primary' : 'bg-outline-variant'}`} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 space-y-5 rounded-xl animate-fade-in-up" noValidate>
        {step === 1 && (
          <fieldset className="space-y-4">
            <legend className="font-mono text-xs uppercase text-on-surface-variant mb-2">Paso 1 · Seleccionar Herramienta *</legend>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="sel-herramienta" className="font-mono text-xs uppercase text-on-surface-variant">Herramienta</label>
              <select
                id="sel-herramienta"
                className="w-full h-12 px-3 bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                value={form.id_herramienta}
                onChange={e => {
                  const id = e.target.value
                  setForm({ ...form, id_herramienta: id })
                  setError('')
                }}
                required
                autoFocus
              >
                <option value="">Seleccionar...</option>
                {herramientas.map(h => (
                  <option key={h.id_herramienta} value={h.id_herramienta}>
                    {h.nombre} - #{h.id_herramienta} (disp: {h.cantidad_disponible})
                  </option>
                ))}
              </select>
              {cargandoHerramientas && (
                <p className="text-xs text-on-surface-variant flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                  Cargando herramientas...
                </p>
              )}
              {!cargandoHerramientas && herramientas.length === 0 && (
                <div className="flex items-center justify-between bg-error-container text-on-error-container p-3 text-sm rounded-lg animate-fade-in">
                  <span>No hay herramientas disponibles o no se pudieron cargar.</span>
                  <button type="button" onClick={cargarHerramientas} className="font-bold uppercase text-xs underline">Reintentar</button>
                </div>
              )}
              {herramientaSeleccionada && (
                <p className="text-xs text-on-surface-variant animate-fade-in">
                  Plazo sugerido de la categoría: <strong className="text-primary">{herramientaSeleccionada.plazo_devolucion || 1} día(s)</strong>
                </p>
              )}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  if (!form.id_herramienta) { setError('Selecciona una herramienta.'); return }
                  setStep(2)
                }}
                className="bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all active:scale-95"
              >
                Siguiente
              </button>
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="space-y-4">
            <legend className="font-mono text-xs uppercase text-on-surface-variant mb-2">Paso 2 · Empleado Responsable *</legend>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="sel-empleado" className="font-mono text-xs uppercase text-on-surface-variant">Empleado</label>
              <select
                id="sel-empleado"
                className="w-full h-12 px-3 bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                value={form.id_empleado}
                onChange={e => { setForm({ ...form, id_empleado: e.target.value }); setError('') }}
                required
                autoFocus
              >
                <option value="">Seleccionar...</option>
                {empleados.map(e => (
                  <option key={e.id_empleado} value={e.id_empleado}>{e.nombre} - {e.area}</option>
                ))}
              </select>
              {cargandoEmpleados && (
                <p className="text-xs text-on-surface-variant flex items-center gap-1.5">
                  <span className="inline-block w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                  Cargando empleados...
                </p>
              )}
              {!cargandoEmpleados && empleados.length === 0 && (
                <div className="flex items-center justify-between bg-error-container text-on-error-container p-3 text-sm rounded-lg animate-fade-in">
                  <span>No se pudieron cargar los empleados.</span>
                  <button type="button" onClick={cargarEmpleados} className="font-bold uppercase text-xs underline">Reintentar</button>
                </div>
              )}
            </div>
            <div className="flex justify-between gap-3">
              <button type="button" className="border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all" onClick={() => setStep(1)}>Atrás</button>
              <button
                type="button"
                onClick={() => {
                  if (!form.id_empleado) { setError('Selecciona el empleado responsable.'); return }
                  if (!form.fecha_devolucion_esperada) aplicarPlazo(herramientaSeleccionada?.plazo_devolucion || 3)
                  setStep(3)
                }}
                className="bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all active:scale-95"
              >
                Siguiente
              </button>
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="space-y-5">
            <legend className="font-mono text-xs uppercase text-on-surface-variant mb-2">Paso 3 · Confirmar Préstamo</legend>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-container rounded-lg p-4">
                <p className="font-mono text-[11px] uppercase text-on-surface-variant">Fecha de préstamo</p>
                <p className="text-lg font-bold text-primary mt-1">{fechaPrestamo.toLocaleString()}</p>
                <p className="text-xs text-on-surface-variant mt-1">Se toma automáticamente de la hora de tu equipo.</p>
              </div>
              <div className="bg-surface-container rounded-lg p-4">
                <p className="font-mono text-[11px] uppercase text-on-surface-variant">Herramienta / Empleado</p>
                <p className="text-sm font-medium mt-1 truncate">{herramientaSeleccionada?.nombre || 'Sin herramienta'}</p>
                <p className="text-sm text-on-surface-variant truncate">{empleados.find(e => String(e.id_empleado) === String(form.id_empleado))?.nombre || 'Sin empleado'}</p>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase text-on-surface-variant">Fecha esperada de devolución *</span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Plazo de devolución rápido">
                {PLAZOS.map(p => (
                  <button
                    key={p.dias}
                    type="button"
                    onClick={() => aplicarPlazo(p.dias)}
                    className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg border transition-all active:scale-95 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none border-primary text-primary hover:bg-primary hover:text-on-primary"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="fecha-dev" className="font-mono text-[11px] uppercase text-on-surface-variant">Día</label>
                  <input
                    id="fecha-dev"
                    type="date"
                    className="h-12 px-3 bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                    value={form.fecha_devolucion_esperada ? form.fecha_devolucion_esperada.slice(0, 10) : ''}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={e => {
                      const dia = e.target.value
                      const hora = form.fecha_devolucion_esperada?.slice(11, 16) || '18:00'
                      setForm({ ...form, fecha_devolucion_esperada: dia ? `${dia}T${hora}` : '' })
                      setError('')
                    }}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="hora-dev" className="font-mono text-[11px] uppercase text-on-surface-variant">Hora</label>
                  <input
                    id="hora-dev"
                    type="time"
                    className="h-12 px-3 bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                    value={form.fecha_devolucion_esperada?.slice(11, 16) || ''}
                    onChange={e => {
                      const hora = e.target.value
                      const dia = form.fecha_devolucion_esperada?.slice(0, 10)
                      setForm({ ...form, fecha_devolucion_esperada: dia ? `${dia}T${hora}` : `${new Date().toISOString().slice(0, 10)}T${hora}` })
                      setError('')
                    }}
                  />
                </div>
              </div>
              {form.fecha_devolucion_esperada && (
                <p className="text-xs text-on-surface-variant animate-fade-in">
                  Devolución estimada: <strong className="text-primary">{new Date(form.fecha_devolucion_esperada).toLocaleString()}</strong>
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="notas" className="font-mono text-xs uppercase text-on-surface-variant">Notas</label>
              <textarea
                id="notas"
                className="w-full px-3 py-2 bg-surface border border-outline-variant text-sm min-h-[80px] rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all"
                value={form.notas}
                onChange={e => setForm({ ...form, notas: e.target.value })}
              />
            </div>

            <div className="flex justify-between gap-3">
              <button type="button" className="border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all" onClick={() => setStep(2)}>Atrás</button>
              <button
                type="submit"
                disabled={cargando}
                className="flex items-center gap-2 bg-secondary-container text-on-secondary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:opacity-90 transition-all active:scale-95 disabled:opacity-60"
              >
                {cargando ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-on-secondary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                    Guardando...
                  </>
                ) : (
                  <>
                    Confirmar Préstamo
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span>
                  </>
                )}
              </button>
            </div>
          </fieldset>
        )}
      </form>
    </div>
  )
}
