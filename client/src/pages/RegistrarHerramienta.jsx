import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function RegistrarHerramienta() {
  const navigate = useNavigate()
  const [categorias, setCategorias] = useState([])
  const [form, setForm] = useState({ nombre: '', descripcion: '', id_categoria: '', num_serie: '', cantidad_total: 1, ubicacion: '' })

  useEffect(() => {
    api.get('/categorias').then(res => setCategorias(res.data.data)).catch(console.error)
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.post('/herramientas', form)
      navigate('/inventario')
    } catch (err) {
      alert(err.response?.data?.mensaje || 'Error al crear herramienta')
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Herramienta</h2>
      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Nombre *</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Categoría *</label>
            <select className="w-full h-12 px-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" value={form.id_categoria} onChange={e => setForm({ ...form, id_categoria: e.target.value })} required>
              <option value="">Seleccionar...</option>
              {categorias.map(c => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Número de Serie</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" value={form.num_serie} onChange={e => setForm({ ...form, num_serie: e.target.value })} />
          </div>
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Cantidad Total *</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" type="number" min="1" value={form.cantidad_total} onChange={e => setForm({ ...form, cantidad_total: parseInt(e.target.value) || 1 })} required />
          </div>
          <div className="flex flex-col gap-xs md:col-span-2">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Ubicación</label>
            <input className="w-full h-12 px-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm" value={form.ubicacion} onChange={e => setForm({ ...form, ubicacion: e.target.value })} />
          </div>
          <div className="flex flex-col gap-xs md:col-span-2">
            <label className="font-mono text-xs uppercase text-on-surface-variant">Descripción</label>
            <textarea className="w-full px-md py-sm bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none text-sm min-h-[100px]" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-md pt-md">
          <button type="submit" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest hover:bg-primary-container transition-all">Registrar Herramienta</button>
          <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest hover:bg-surface-container transition-all" onClick={() => navigate('/inventario')}>Cancelar</button>
        </div>
      </form>
    </div>
  )
}
