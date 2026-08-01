import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function RegistrarEmpleado() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ nombre: '', area: '', telefono: '', email: '' })

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.post('/empleados', form)
      navigate('/empleados')
    } catch (err) { alert(err.response?.data?.mensaje || 'Error') }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Empleado</h2>
      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Nombre *</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Área</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} />
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Teléfono</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} />
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Email</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-md pt-md">
          <button type="submit" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest">Registrar</button>
          <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => navigate('/empleados')}>Cancelar</button>
        </div>
      </form>
    </div>
  )
}
