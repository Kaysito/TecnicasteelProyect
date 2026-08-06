import { useState, useEffect } from 'react'
import api from '../services/api'

const ESTADOS = {
  reportado: { label: 'Reportado', badge: 'bg-red-100 text-red-700 border border-red-200' },
  en_revision: { label: 'En revisión', badge: 'bg-yellow-100 text-yellow-800 border border-yellow-200' },
  resuelto: { label: 'Resuelto', badge: 'bg-green-100 text-green-800 border border-green-200' }
}

const TIPOS = {
  rotura: 'Rotura',
  perdida: 'Pérdida',
  calibracion: 'Calibración',
  otro: 'Otro'
}

const initialForm = {
  id_herramienta: '',
  titulo: '',
  descripcion: '',
  tipo: 'otro',
  reportado_por: ''
}

export default function Incidencias() {
  const [incidencias, setIncidencias] = useState([])
  const [herramientas, setHerramientas] = useState([])
  const [empleados, setEmpleados] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [filtroEstado, setFiltroEstado] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('')
  const [mensaje, setMensaje] = useState(null)

  async function cargarIncidencias() {
    setLoading(true)
    try {
      const params = {}
      if (filtroEstado) params.estado = filtroEstado
      if (filtroTipo) params.tipo = filtroTipo
      const res = await api.get('/incidencias', { params })
      setIncidencias(res.data.data)
    } catch (err) { setMensaje({ tipo: 'error', texto: 'Error al cargar incidencias' }) }
    finally { setLoading(false) }
  }

  useEffect(() => { cargarIncidencias() }, [filtroEstado, filtroTipo])

  useEffect(() => {
    api.get('/herramientas').then(res => setHerramientas(res.data.data)).catch(console.error)
    api.get('/empleados').then(res => setEmpleados(res.data.data)).catch(console.error)
  }, [])

  function mostrarMensaje(tipo, texto) {
    setMensaje({ tipo, texto })
    setTimeout(() => setMensaje(null), 4000)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.titulo || !form.descripcion) { mostrarMensaje('error', 'Título y descripción son obligatorios'); return }
    try {
      const res = await api.post('/incidencias', {
        id_herramienta: form.id_herramienta ? Number(form.id_herramienta) : null,
        titulo: form.titulo,
        descripcion: form.descripcion,
        tipo: form.tipo,
        reportado_por: form.reportado_por ? Number(form.reportado_por) : null
      })
      setShowForm(false)
      setForm(initialForm)
      mostrarMensaje('ok', res.data.mensaje || 'Incidencia reportada')
      cargarIncidencias()
    } catch (err) { mostrarMensaje('error', err.response?.data?.mensaje || 'Error al reportar incidencia') }
  }

  async function cambiarEstado(id, estado) {
    try {
      const res = await api.patch(`/incidencias/${id}/estado`, { estado })
      mostrarMensaje('ok', res.data.mensaje || 'Estado actualizado')
      cargarIncidencias()
    } catch (err) { mostrarMensaje('error', err.response?.data?.mensaje || 'Error al actualizar estado') }
  }

  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div>
          <h2 className="text-3xl font-semibold text-primary tracking-tight">Control de Incidencias</h2>
          <p className="text-on-surface-variant text-sm">Reporte y seguimiento de incidencias de herramientas</p>
        </div>
        <div className="flex gap-sm items-center">
          <select className="border border-outline-variant bg-surface-container-low px-md py-sm text-sm" value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)}>
            <option value="">Todos los tipos</option>
            {Object.entries(TIPOS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <select className="border border-outline-variant bg-surface-container-low px-md py-sm text-sm" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
            <option value="">Todos los estados</option>
            <option value="reportado">Reportado</option>
            <option value="en_revision">En revisión</option>
            <option value="resuelto">Resuelto</option>
          </select>
          <button onClick={() => setShowForm(true)} className="bg-primary text-on-primary px-md py-sm font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all duration-200 active:scale-95 flex items-center gap-xs">
            <span className="material-symbols-outlined">add</span> Reportar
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
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Incidencia</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Herramienta</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Tipo</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Reportado por</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Fecha</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-center">Estado</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {incidencias.map((inc, i) => (
                <tr key={inc.id_incidencia} className="hover:bg-surface-container-low transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 30}ms` }}>
                  <td className="p-md">
                    <p className="text-sm font-medium">{inc.titulo}</p>
                    <p className="text-xs text-on-surface-variant truncate max-w-[220px]" title={inc.descripcion}>{inc.descripcion}</p>
                  </td>
                  <td className="p-md text-sm text-on-surface-variant">{inc.herramienta_nombre || '-'}</td>
                  <td className="p-md"><span className="text-xs font-mono uppercase text-primary">{TIPOS[inc.tipo] || inc.tipo}</span></td>
                  <td className="p-md text-sm text-on-surface-variant">{inc.reportado_por_nombre || '-'}</td>
                  <td className="p-md text-sm">{new Date(inc.created_at).toLocaleDateString()}</td>
                  <td className="p-md text-center">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase ${ESTADOS[inc.estado]?.badge || ESTADOS.reportado.badge}`}>{ESTADOS[inc.estado]?.label || inc.estado}</span>
                  </td>
                  <td className="p-md text-right space-x-sm">
                    {inc.estado === 'reportado' && (
                      <button onClick={() => cambiarEstado(inc.id_incidencia, 'en_revision')} className="text-yellow-700 font-mono text-xs uppercase hover:underline">Revisar</button>
                    )}
                    {inc.estado !== 'resuelto' && (
                      <button onClick={() => cambiarEstado(inc.id_incidencia, 'resuelto')} className="text-green-700 font-mono text-xs uppercase hover:underline">Resolver</button>
                    )}
                  </td>
                </tr>
              ))}
              {!loading && incidencias.length === 0 && (
                <tr><td colSpan="7" className="p-md text-center text-on-surface-variant">Sin incidencias registradas</td></tr>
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
              <h3 className="text-xl font-semibold text-primary">Reportar Incidencia</h3>
              <button type="button" className="p-xs hover:bg-surface-container-high transition-colors rounded" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Título *</label>
              <input type="text" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} placeholder="Ej. Taladro no enciende" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs uppercase text-on-surface-variant">Herramienta</label>
                <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.id_herramienta} onChange={e => setForm({ ...form, id_herramienta: e.target.value })}>
                  <option value="">No aplica...</option>
                  {herramientas.filter(h => h.estado !== 'baja').map(h => (
                    <option key={h.id_herramienta} value={h.id_herramienta}>{h.nombre} - #{h.id_herramienta}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-mono text-xs uppercase text-on-surface-variant">Tipo *</label>
                <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                  {Object.entries(TIPOS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Reportado por</label>
              <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={form.reportado_por} onChange={e => setForm({ ...form, reportado_por: e.target.value })}>
                <option value="">Seleccionar empleado...</option>
                {empleados.filter(e => e.activo).map(e => (
                  <option key={e.id_empleado} value={e.id_empleado}>{e.nombre} - {e.area}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Descripción *</label>
              <textarea className="w-full px-md py-sm bg-surface border border-outline-variant text-sm min-h-[100px]" value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} required />
            </div>

            <div className="flex gap-md pt-md justify-end">
              <button type="button" className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => setShowForm(false)}>Cancelar</button>
              <button type="submit" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95">Reportar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
