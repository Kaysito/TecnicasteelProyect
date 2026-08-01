import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Historial() {
  const [prestamos, setPrestamos] = useState([])
  useEffect(() => { api.get('/prestamos').then(res => setPrestamos(res.data.data)).catch(console.error) }, [])

  return (
    <div className="space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Historial de Movimientos</h2>
      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden">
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
              {prestamos.map(p => (
                <tr key={p.id_prestamo} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-md font-mono text-primary font-bold">#{p.id_prestamo}</td>
                  <td className="p-md text-sm">{p.herramienta_nombre}</td>
                  <td className="p-md text-sm">{p.empleado_nombre}</td>
                  <td className="p-md text-sm">{new Date(p.fecha_prestamo).toLocaleDateString()}</td>
                  <td className="p-md text-sm">{p.fecha_devolucion_real ? new Date(p.fecha_devolucion_real).toLocaleDateString() : '-'}</td>
                  <td className="p-md text-center">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase ${
                      p.estado === 'devuelto' ? 'bg-green-100 text-green-800 border border-green-200' :
                      p.estado === 'vencido' ? 'bg-error-container text-on-error-container border border-error' :
                      'bg-yellow-100 text-yellow-800 border border-yellow-200'
                    }`}>{p.estado}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
