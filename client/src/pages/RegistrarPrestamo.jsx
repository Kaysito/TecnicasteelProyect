import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import api from '../services/api'

export default function RegistrarPrestamo() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const herramientaInicial = searchParams.get('herramienta') || ''
  const [herramientas, setHerramientas] = useState([])
  const [empleados, setEmpleados] = useState([])
  const [step, setStep] = useState(herramientaInicial ? 2 : 1)
  const [form, setForm] = useState({ id_herramienta: herramientaInicial, id_empleado: '', fecha_devolucion_esperada: '', notas: '' })

  useEffect(() => {
    api.get('/herramientas?estado=disponible').then(res => setHerramientas(res.data.data || res.data)).catch(console.error)
    api.get('/empleados').then(res => setEmpleados(res.data.data || res.data)).catch(console.error)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.post('/prestamos', form)
      navigate('/dashboard')
    } catch (err) { alert(err.response?.data?.mensaje || 'Error al registrar préstamo') }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Préstamo</h2>

      <div className="grid grid-cols-3 gap-md max-w-4xl mx-auto mb-lg">
        {['Herramienta', 'Empleado', 'Confirmar'].map((label, i) => (
          <div key={i} className="flex flex-col items-center gap-xs relative">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 ${step >= i + 1 ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant border-2 border-outline-variant'}`}>{i + 1}</div>
            <span className={`font-mono text-xs uppercase ${step >= i + 1 ? 'text-primary' : 'text-on-surface-variant'}`}>{label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        {step === 1 && (
          <div className="space-y-md">
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Seleccionar Herramienta *</label>
              <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.id_herramienta} onChange={e => setForm({ ...form, id_herramienta: e.target.value })} required>
                <option value="">Seleccionar...</option>
                {herramientas.map(h => <option key={h.id_herramienta} value={h.id_herramienta}>{h.nombre} - #{h.id_herramienta} (disp: {h.cantidad_disponible})</option>)}
              </select>
            </div>
            <button type="button" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => setStep(2)}>Siguiente</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-md">
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Empleado Responsable *</label>
              <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.id_empleado} onChange={e => setForm({ ...form, id_empleado: e.target.value })} required>
                <option value="">Seleccionar...</option>
                {empleados.map(e => <option key={e.id_empleado} value={e.id_empleado}>{e.nombre} - {e.area}</option>)}
              </select>
            </div>
            <div className="flex justify-between">
              <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => setStep(1)}>Atrás</button>
              <button type="button" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => setStep(3)}>Siguiente</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-md">
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Fecha de Devolución Esperada *</label>
              <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" type="datetime-local" value={form.fecha_devolucion_esperada} onChange={e => setForm({ ...form, fecha_devolucion_esperada: e.target.value })} required />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Notas</label>
              <textarea className="w-full px-md py-sm bg-surface border border-outline-variant text-sm min-h-[80px]" value={form.notas} onChange={e => setForm({ ...form, notas: e.target.value })} />
            </div>
            <div className="flex justify-between">
              <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => setStep(2)}>Atrás</button>
              <button type="submit" className="bg-secondary-container text-on-secondary px-lg py-md font-bold uppercase tracking-widest">Confirmar Préstamo</button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
