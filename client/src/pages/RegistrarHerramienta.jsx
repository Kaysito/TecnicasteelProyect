import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const initialForm = { nombre: '', descripcion: '', id_categoria: '', num_serie: '', cantidad_total: 1, ubicacion: '' }

export default function RegistrarHerramienta() {
  const navigate = useNavigate()
  const [categorias, setCategorias] = useState([])
  const [cargandoCat, setCargandoCat] = useState(true)
  const [form, setForm] = useState(initialForm)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/categorias')
      .then(res => setCategorias(res.data.data))
      .catch(() => setError('No se pudieron cargar las categorías. Intenta recargar la página.'))
      .finally(() => setCargandoCat(false))
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setCargando(true)
    try {
      await api.post('/herramientas', form)
      navigate('/inventario')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al crear la herramienta')
      setCargando(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Herramienta</h2>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 space-y-5 rounded-xl animate-fade-in-up" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="her-nombre" className="font-mono text-xs uppercase text-on-surface-variant">Nombre *</label>
            <input id="her-nombre" autoFocus className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="her-categoria" className="font-mono text-xs uppercase text-on-surface-variant">Categoría *</label>
            {cargandoCat ? (
              <div className="h-12 flex items-center gap-2 px-md bg-surface border border-outline-variant rounded-lg text-sm text-on-surface-variant">
                <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                Cargando categorías...
              </div>
            ) : (
              <select id="her-categoria" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.id_categoria} onChange={e => setForm({ ...form, id_categoria: e.target.value })} required>
                <option value="">Seleccionar...</option>
                {categorias.map(c => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
              </select>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="her-serie" className="font-mono text-xs uppercase text-on-surface-variant">Número de Serie</label>
            <input id="her-serie" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.num_serie} onChange={e => setForm({ ...form, num_serie: e.target.value })} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="her-cantidad" className="font-mono text-xs uppercase text-on-surface-variant">Cantidad Total *</label>
            <input id="her-cantidad" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" type="number" min="1" value={form.cantidad_total} onChange={e => setForm({ ...form, cantidad_total: parseInt(e.target.value) || 1 })} required />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="her-ubicacion" className="font-mono text-xs uppercase text-on-surface-variant">Ubicación</label>
            <input id="her-ubicacion" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={form.ubicacion} onChange={e => setForm({ ...form, ubicacion: e.target.value })} placeholder="Ej. Almacén A, Estante 3" />
          </div>
          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label htmlFor="her-descripcion" className="font-mono text-xs uppercase text-on-surface-variant">Descripción</label>
            <textarea id="her-descripcion" className="w-full px-md py-sm bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all min-h-[100px]" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
          </div>
        </div>
        <div className="flex gap-3 justify-end pt-2">
          <button type="button" className="border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all" onClick={() => navigate('/inventario')}>Cancelar</button>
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
                Registrar Herramienta
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">build</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
