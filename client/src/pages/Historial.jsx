import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Historial() {
  const [prestamos, setPrestamos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('')

  useEffect(() => {
    api.get('/prestamos')
      .then(res => setPrestamos(res.data.data))
      .catch(() => setError('No se pudo cargar el historial.'))
      .finally(() => setCargando(false))
  }, [])

  const q = busqueda.trim().toLowerCase()
  const visibles = prestamos.filter(p =>
    (!filtroEstado || p.estado === filtroEstado) &&
    (!q ||
      (p.herramienta_nombre || '').toLowerCase().includes(q) ||
      (p.empleado_nombre || '').toLowerCase().includes(q) ||
      String(p.id_prestamo).includes(q))
  )

  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div>
          <h2 className="text-3xl font-semibold text-primary tracking-tight">Historial de Movimientos</h2>
          <p className="text-on-surface-variant text-sm">{visibles.length} movimiento(s)</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-sm">
          <input
            className="px-md py-2.5 border border-outline-variant bg-surface-container-low text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            placeholder="Buscar por herramienta o empleado..."
            aria-label="Buscar en historial"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
          <select className="border border-outline-variant bg-surface-container-low px-md py-2.5 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all" aria-label="Filtrar por estado" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
            <option value="">Todos los estados</option>
            <option value="activo">Activo</option>
            <option value="devuelto">Devuelto</option>
            <option value="vencido">Vencido</option>
          </select>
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
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">ID</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Herramienta</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Empleado</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Préstamo</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Devolución</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-center">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {visibles.map((p, i) => (
                <tr key={p.id_prestamo} className="hover:bg-surface-container-low transition-colors animate-fade-in-up" style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}>
                  <td className="p-md font-mono text-primary font-bold">#{p.id_prestamo}</td>
                  <td className="p-md text-sm">{p.herramienta_nombre}</td>
                  <td className="p-md text-sm">{p.empleado_nombre}</td>
                  <td className="p-md text-sm">{new Date(p.fecha_prestamo).toLocaleDateString()}</td>
                  <td className="p-md text-sm">{p.fecha_devolucion_real ? new Date(p.fecha_devolucion_real).toLocaleDateString() : '-'}</td>
                  <td className="p-md text-center">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase rounded ${
                      p.estado === 'devuelto' ? 'bg-green-100 text-green-800 border border-green-200' :
                      p.estado === 'vencido' ? 'bg-error-container text-on-error-container border border-error' :
                      'bg-yellow-100 text-yellow-800 border border-yellow-200'
                    }`}>{p.estado}</span>
                  </td>
                </tr>
              ))}
              {!cargando && visibles.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-md text-center text-on-surface-variant py-8">
                    {busqueda || filtroEstado ? 'Sin resultados con los filtros actuales.' : 'Aún no hay movimientos registrados.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {cargando && <div className="flex justify-center p-md"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" /></div>}
        </div>
      </div>
    </div>
  )
}