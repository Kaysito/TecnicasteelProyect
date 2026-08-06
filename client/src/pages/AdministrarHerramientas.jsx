import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function AdministrarHerramientas() {
  const [herramientas, setHerramientas] = useState([])
  const [categorias, setCategorias] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [editando, setEditando] = useState(null)
  const [form, setForm] = useState({})
  const [guardando, setGuardando] = useState(false)

  async function cargar() {
    setCargando(true)
    try {
      const res = await api.get('/herramientas')
      setHerramientas(res.data.data)
    } catch (err) {
      setError('No se pudieron cargar las herramientas.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargar()
    api.get('/categorias').then(res => setCategorias(res.data.data)).catch(() => {})
  }, [])

  function abrirEdicion(h) {
    setEditando(h)
    setForm({ nombre: h.nombre, descripcion: h.descripcion || '', id_categoria: String(h.id_categoria || ''), num_serie: h.num_serie || '', cantidad_total: h.cantidad_total, ubicacion: h.ubicacion || '' })
  }

  async function guardarEdicion(e) {
    e.preventDefault()
    setGuardando(true)
    try {
      await api.put(`/herramientas/${editando.id_herramienta}`, {
        nombre: form.nombre,
        descripcion: form.descripcion,
        id_categoria: Number(form.id_categoria),
        num_serie: form.num_serie,
        cantidad_total: form.cantidad_total,
        ubicacion: form.ubicacion
      })
      setEditando(null)
      cargar()
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo actualizar la herramienta.')
    } finally {
      setGuardando(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('¿Dar de baja esta herramienta? Esta acción no se puede deshacer.')) return
    try {
      await api.delete(`/herramientas/${id}`)
      cargar()
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo dar de baja.')
    }
  }

  const q = busqueda.trim().toLowerCase()
  const visibles = herramientas.filter(h =>
    !q || (h.nombre || '').toLowerCase().includes(q) || String(h.id_herramienta).includes(q)
  )

  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Administrar Herramientas</h2>
        <div className="flex flex-wrap gap-sm items-center">
          <input
            className="px-md py-2.5 border border-outline-variant bg-surface-container-low text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            placeholder="Buscar herramienta..."
            aria-label="Buscar herramienta"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
          <Link to="/herramientas/nueva" className="flex items-center gap-1.5 bg-primary text-on-primary px-md py-2.5 font-mono text-xs uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all active:scale-95">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span> Nueva
          </Link>
        </div>
      </div>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden rounded-xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Nombre</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Categoría</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Disponibles</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Estado</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">QR</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {visibles.map((h, i) => (
                <tr key={h.id_herramienta} className="hover:bg-surface-container-low transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 30}ms` }}>
                  <td className="p-md text-sm font-medium">#{h.id_herramienta} - {h.nombre}</td>
                  <td className="p-md text-sm text-on-surface-variant">{h.categoria_nombre}</td>
                  <td className="p-md text-sm">{h.cantidad_disponible}/{h.cantidad_total}</td>
                  <td className="p-md">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase rounded ${
                      h.estado === 'disponible' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                    }`}>{h.estado}</span>
                  </td>
                  <td className="p-md">{h.qr_code_url ? <span className="text-green-600 font-mono text-xs flex items-center gap-1"><span className="material-symbols-outlined text-[16px]" aria-hidden="true">qr_code</span>Generado</span> : <span className="text-on-surface-variant font-mono text-xs">-</span>}</td>
                  <td className="p-md text-right space-x-sm">
                    <button className="text-primary font-mono text-xs uppercase hover:underline" onClick={() => abrirEdicion(h)}>Editar</button>
                    <button className="text-error font-mono text-xs uppercase hover:underline" onClick={() => handleDelete(h.id_herramienta)}>Baja</button>
                  </td>
                </tr>
              ))}
              {!cargando && visibles.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-md text-center text-on-surface-variant py-8">
                    {busqueda ? 'Sin resultados para tu búsqueda.' : 'No hay herramientas registradas.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {cargando && <div className="flex justify-center p-md"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" /></div>}
        </div>
      </div>

      {editando && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-md" onClick={() => setEditando(null)}>
          <form onSubmit={guardarEdicion} className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 w-full max-w-xl space-y-4 rounded-xl animate-scale-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-primary">Editar Herramienta #{editando.id_herramienta}</h3>
              <button type="button" className="p-1.5 hover:bg-surface-container-high transition-colors rounded-full focus:ring-2 focus:ring-primary outline-none" onClick={() => setEditando(null)}>
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ed-nombre" className="font-mono text-xs uppercase text-on-surface-variant">Nombre *</label>
                <input id="ed-nombre" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none" value={form.nombre || ''} onChange={e => setForm({ ...form, nombre: e.target.value })} required />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ed-categoria" className="font-mono text-xs uppercase text-on-surface-variant">Categoría *</label>
                <select id="ed-categoria" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none" value={form.id_categoria || ''} onChange={e => setForm({ ...form, id_categoria: e.target.value })} required>
                  <option value="">Seleccionar...</option>
                  {categorias.map(c => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ed-serie" className="font-mono text-xs uppercase text-on-surface-variant">Número de Serie</label>
                <input id="ed-serie" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none" value={form.num_serie || ''} onChange={e => setForm({ ...form, num_serie: e.target.value })} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ed-cantidad" className="font-mono text-xs uppercase text-on-surface-variant">Cantidad Total *</label>
                <input id="ed-cantidad" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none" type="number" min="1" value={form.cantidad_total || ''} onChange={e => setForm({ ...form, cantidad_total: parseInt(e.target.value) || 1 })} required />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label htmlFor="ed-ubicacion" className="font-mono text-xs uppercase text-on-surface-variant">Ubicación</label>
                <input id="ed-ubicacion" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none" value={form.ubicacion || ''} onChange={e => setForm({ ...form, ubicacion: e.target.value })} />
              </div>
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label htmlFor="ed-descripcion" className="font-mono text-xs uppercase text-on-surface-variant">Descripción</label>
                <textarea id="ed-descripcion" className="w-full px-md py-sm bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none min-h-[80px]" value={form.descripcion || ''} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
              </div>
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <button type="button" className="border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all" onClick={() => setEditando(null)}>Cancelar</button>
              <button type="submit" disabled={guardando} className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all active:scale-95 disabled:opacity-60">
                {guardando ? (
                  <>
                    <span className="inline-block w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                    Guardando...
                  </>
                ) : 'Guardar cambios'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}