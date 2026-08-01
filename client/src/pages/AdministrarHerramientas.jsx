import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function AdministrarHerramientas() {
  const [herramientas, setHerramientas] = useState([])

  useEffect(() => { api.get('/herramientas').then(res => setHerramientas(res.data.data)).catch(console.error) }, [])

  async function handleDelete(id) {
    if (!confirm('¿Dar de baja esta herramienta?')) return
    try {
      await api.delete(`/herramientas/${id}`)
      setHerramientas(herramientas.filter(h => h.id_herramienta !== id))
    } catch (err) { alert(err.response?.data?.mensaje || 'Error') }
  }

  return (
    <div className="space-y-lg">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Administrar Herramientas</h2>
        <Link to="/herramientas/nueva" className="bg-primary text-on-primary px-md py-sm font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all flex items-center gap-xs">
          <span className="material-symbols-outlined">add</span> Nueva
        </Link>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden">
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
              {herramientas.map(h => (
                <tr key={h.id_herramienta} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-md text-sm font-medium">{h.nombre}</td>
                  <td className="p-md text-sm text-on-surface-variant">{h.categoria_nombre}</td>
                  <td className="p-md text-sm">{h.cantidad_disponible}/{h.cantidad_total}</td>
                  <td className="p-md"><span className={`text-[10px] font-black px-xs py-[1px] uppercase ${h.estado === 'disponible' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'}`}>{h.estado}</span></td>
                  <td className="p-md">{h.qr_code_url ? <span className="text-green-600 font-mono text-xs">✓ Generado</span> : <span className="text-on-surface-variant font-mono text-xs">-</span>}</td>
                  <td className="p-md text-right space-x-sm">
                    <button className="text-primary font-mono text-xs uppercase hover:underline">Editar</button>
                    <button className="text-error font-mono text-xs uppercase hover:underline" onClick={() => handleDelete(h.id_herramienta)}>Baja</button>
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
