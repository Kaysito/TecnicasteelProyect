import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const initialForm = { nombre: '', area: '', telefono: '', email: '' }

export default function RegistrarEmpleado() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setCargando(true)
    try {
      await api.post('/empleados', form)
      navigate('/empleados')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al registrar el empleado')
      setCargando(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Empleado</h2>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 space-y-5 rounded-xl animate-fade-in-up" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="emp-nombre" className="font-mono text-xs uppercase text-on-surface-variant">Nombre *</label>
            <input id="emp-nombre" autoFocus className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="emp-area" className="font-mono text-xs uppercase text-on-surface-variant">Área</label>
            <input id="emp-area" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} placeholder="Ej. Producción" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="emp-telefono" className="font-mono text-xs uppercase text-on-surface-variant">Teléfono</label>
            <input id="emp-telefono" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} type="tel" placeholder="Ej. 55 1234 5678" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="emp-email" className="font-mono text-xs uppercase text-on-surface-variant">Email</label>
            <input id="emp-email" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} type="email" placeholder="nombre@empresa.com" />
          </div>
        </div>
        <div className="flex gap-3 justify-end pt-2">
          <button type="button" className="border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all" onClick={() => navigate('/empleados')}>Cancelar</button>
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
                Registrar Empleado
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">person_add</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
