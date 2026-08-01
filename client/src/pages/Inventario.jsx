import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Inventario() {
  const [herramientas, setHerramientas] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')

  useEffect(() => {
    const params = {}
    if (filtroEstado) params.estado = filtroEstado
    if (busqueda) params.busqueda = busqueda
    api.get('/herramientas', { params }).then(res => setHerramientas(res.data.data)).catch(console.error)
  }, [busqueda, filtroEstado])

  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Inventario General</h2>
        <div className="flex gap-sm">
          <input
            className="px-md py-sm border border-outline-variant bg-surface-container-low text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Buscar herramientas..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
          <select className="border border-outline-variant bg-surface-container-low px-md py-sm text-sm" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
            <option value="">Todos</option>
            <option value="disponible">Disponible</option>
            <option value="prestada">Prestada</option>
            <option value="mantenimiento">Mantenimiento</option>
          </select>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">ID</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Nombre</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Categoría</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Disponibles</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Ubicación</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {herramientas.map(h => (
                <tr key={h.id_herramienta} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-md font-mono text-primary font-bold">#{h.id_herramienta}</td>
                  <td className="p-md text-sm font-medium">{h.nombre}</td>
                  <td className="p-md text-sm text-on-surface-variant">{h.categoria_nombre}</td>
                  <td className="p-md text-sm">{h.cantidad_disponible}/{h.cantidad_total}</td>
                  <td className="p-md text-sm text-on-surface-variant">{h.ubicacion || '-'}</td>
                  <td className="p-md text-center">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase ${
                      h.estado === 'disponible' ? 'bg-green-100 text-green-800 border border-green-200' :
                      h.estado === 'prestada' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                      h.estado === 'mantenimiento' ? 'bg-error-container text-on-error-container border border-error' :
                      'bg-outline-variant text-on-surface-variant'
                    }`}>{h.estado}</span>
                  </td>
                </tr>
              ))}
              {herramientas.length === 0 && (
                <tr><td colSpan="6" className="p-md text-center text-on-surface-variant">Sin herramientas registradas</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
