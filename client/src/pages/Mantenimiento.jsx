import { useState, useEffect } from 'react'
import api from '../services/api'

const ESTADOS = {
  pendiente: { label: 'Pendiente', badge: 'bg-yellow-100 text-yellow-800 border border-yellow-200' },
  completado: { label: 'Completado', badge: 'bg-green-100 text-green-800 border border-green-200' },
  cancelado: { label: 'Cancelado', badge: 'bg-gray-200 text-gray-700 border border-gray-300' }
}

const TIPOS = {
  preventivo: 'Preventivo',
  correctivo: 'Correctivo'
}

const initialForm = {
  id_herramienta: '',
  tipo: 'preventivo',
  descripcion: '',
  fecha_programada: '',
  costo: 0,
  responsable: ''
}

export default function Mantenimiento() {
  const [mantenimientos, setMantenimientos] = useState([])
  const [herramientas, setHerramientas] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [filtroEstado, setFiltroEstado] = useState('')
  const [mensaje, setMensaje] = useState(null)

  async function cargarMantenimientos() {
    setLoading(true)
    try {
      const params = {}
      if (filtroEstado) params.estado = filtroEstado
      const res = await api.get('/mantenimientos', { params })
      setMantenimientos(res.data.data)
    } catch (err) { setMensaje({ tipo: 'error', texto: 'Error al cargar mantenimientos' }) }
    finally { setLoading(false) }
  }

  useEffect(() => { cargarMantenimientos() }, [filtroEstado])

  useEffect(() => {
    api.get('/herramientas').then(res => setHerramientas(res.data.data)).catch(console.error)
  }, [])

  function mostrarMensaje(tipo, texto) {
    setMensaje({ tipo, texto })
    setTimeout(() => setMensaje(null), 4000)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.id_herramienta) { mostrarMensaje('error', 'Selecciona una herramienta'); return }
    try {
      const res = await api.post('/mantenimientos', {
        id_herramienta: Number(form.id_herramienta),
        tipo: form.tipo,
        descripcion: form.descripcion,
        fecha_programada: form.fecha_programada || null,
        costo: Number(form.costo) || 0,
        responsable: form.responsable
      })
      setShowForm(false)
      setForm(initialForm)
      mostrarMensaje('ok', res.data.mensaje || 'Mantenimiento programado')
      cargarMantenimientos()
    } catch (err) { mostrarMensaje('error', err.response?.data?.mensaje || 'Error al crear mantenimiento') }
  }

  async function cambiarEstado(id, estado) {
    try {
      const res = await api.patch(`/mantenimientos/${id}/estado`, { estado })
      mostrarMensaje('ok', res.data.mensaje || 'Estado actualizado')
      cargarMantenimientos()
    } catch (err) { mostrarMensaje('error', err.response?.data?.mensaje || 'Error al actualizar estado') }
  }

  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div>
          <h2 className="text-3xl font-semibold text-primary tracking-tight">Gestión de Mantenimiento</h2>
          <p className="text-on-surface-variant text-sm">Programación y seguimiento del mantenimiento de herramientas</p>
        </div>
        <div className="flex gap-sm items-center">
          <select className="border border-outline-variant bg-surface-container-low px-md py-sm text-sm" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
            <option value="">Todos los estados</option>
            <option value="pendiente">Pendiente</option>
            <option value="completado">Completado</option>
            <option value="cancelado">Cancelado</option>
          </select>
          <button onClick={() => setShowForm(true)} className="bg-primary text-on-primary px-md py-sm font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all duration-200 active:scale-95 flex items-center gap-xs">
            <span className="material-symbols-outlined">add</span> Programar
          </button>
        </div>
      </div>

      {mensaje && (
        <div className={`p-md rounded-lg border animate-fade-in ${mensaje.tipo === 'ok' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-700'}`}>
          {mensaje.texto}
        </div>
      )}

      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Herramienta</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Tipo</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Programado</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Responsable</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-right">Costo</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-center">Estado</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {mantenimientos.map((m, i) => (
                <tr key={m.id_mantenimiento} className="hover:bg-surface-container-low transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 30}ms` }}>
                  <td className="p-md">
                    <p className="text-sm font-medium">{m.herramienta_nombre}</p>
                    {m.descripcion && <p className="text-xs text-on-surface-variant truncate max-w-[220px]" title={m.descripcion}>{m.descripcion}</p>}
                  </td>
                  <td className="p-md"><span className="text-xs font-mono uppercase text-primary">{TIPOS[m.tipo] || m.tipo}</span></td>
                  <td className="p-md text-sm">{m.fecha_programada ? new Date(m.fecha_programada).toLocaleDateString() : '-'}</td>
                  <td className="p-md text-sm text-on-surface-variant">{m.responsable || '-'}</td>
                  <td className="p-md text-sm text-right font-mono">${Number(m.costo || 0).toLocaleString()}</td>
                  <td className="p-md text-center">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase ${ESTADOS[m.estado]?.badge || ESTADOS.pendiente.badge}`}>{ESTADOS[m.estado]?.label || m.estado}</span>
                  </td>
                  <td className="p-md text-right space-x-sm">
                    {m.estado === 'pendiente' && (
                      <>
                        <button onClick={() => cambiarEstado(m.id_mantenimiento, 'completado')} className="text-green-700 font-mono text-xs uppercase hover:underline">Completar</button>
                        <button onClick={() => cambiarEstado(m.id_mantenimiento, 'cancelado')} className="text-error font-mono text-xs uppercase hover:underline">Cancelar</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {!loading && mantenimientos.length === 0 && (
                <tr><td colSpan="7" className="p-md text-center text-on-surface-variant">Sin mantenimientos registrados</td></tr>
              )}
            </tbody>
          </table>
          {loading && <div className="flex justify-center p-md"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" /></div>}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-md" onClick={() => setShowForm(false)}>
          <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-lg w-full max-w-xl space-y-md animate-scale-in max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-semibold text-primary">Programar Mantenimiento</h3>
              <button type="button" className="p-xs hover:bg-surface-container-high transition-colors rounded" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Herramienta *</label>
              <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.id_herramienta} onChange={e => setForm({ ...form, id_herramienta: e.target.value })} required>
                <option value="">Seleccionar...</option>
                {herramientas.filter(h => h.estado !== 'baja').map(h => (
                  <option key={h.id_herramienta} value={h.id_herramienta}>{h.nombre} - #{h.id_herramienta}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs uppercase text-on-surface-variant">Tipo *</label>
                <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                  <option value="preventivo">Preventivo</option>
                  <option value="correctivo">Correctivo</option>
                </select>
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs uppercase text-on-surface-variant">Fecha programada</label>
                <input type="date" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.fecha_programada} onChange={e => setForm({ ...form, fecha_programada: e.target.value })} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs uppercase text-on-surface-variant">Costo estimado</label>
                <input type="number" min="0" step="0.01" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.costo} onChange={e => setForm({ ...form, costo: e.target.value })} />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs uppercase text-on-surface-variant">Responsable</label>
                <input type="text" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.responsable} onChange={e => setForm({ ...form, responsable: e.target.value })} />
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Descripción</label>
              <textarea className="w-full px-md py-sm bg-surface border border-outline-variant text-sm min-h-[80px]" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} />
            </div>

            <div className="flex gap-md pt-md justify-end">
              <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => setShowForm(false)}>Cancelar</button>
              <button type="submit" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95">Guardar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
