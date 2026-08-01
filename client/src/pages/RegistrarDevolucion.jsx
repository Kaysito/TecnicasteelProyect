import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function RegistrarDevolucion() {
  const navigate = useNavigate()
  const [prestamosActivos, setPrestamosActivos] = useState([])
  const [selected, setSelected] = useState('')

  useEffect(() => {
    api.get('/prestamos?estado=activo').then(res => setPrestamosActivos(res.data.data)).catch(console.error)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!selected) return
    try {
      await api.put(`/prestamos/${selected}/devolver`)
      navigate('/dashboard')
    } catch (err) { alert(err.response?.data?.mensaje || 'Error al registrar devolución') }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Devolución</h2>
      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        <div className="flex flex-col gap-xs">
          <label className="font-mono text-xs uppercase text-on-surface-variant">Préstamo a devolver *</label>
          <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={selected} onChange={e => setSelected(e.target.value)} required>
            <option value="">Seleccionar préstamo activo...</option>
            {prestamosActivos.map(p => (
              <option key={p.id_prestamo} value={p.id_prestamo}>
                #{p.id_prestamo} - {p.herramienta_nombre} → {p.empleado_nombre} ({new Date(p.fecha_prestamo).toLocaleDateString()})
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-md pt-md">
          <button type="submit" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest hover:bg-primary-container transition-all">Registrar Devolución</button>
          <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => navigate('/dashboard')}>Cancelar</button>
        </div>
      </form>
    </div>
  )
}
