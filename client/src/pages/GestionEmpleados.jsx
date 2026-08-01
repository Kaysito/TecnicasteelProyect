import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

export default function GestionEmpleados() {
  const [empleados, setEmpleados] = useState([])
  useEffect(() => { api.get('/empleados').then(res => setEmpleados(res.data.data)).catch(console.error) }, [])

  return (
    <div className="space-y-lg">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Gestión de Empleados</h2>
        <Link to="/empleados/nuevo" className="bg-primary text-on-primary px-md py-sm font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all flex items-center gap-xs">
          <span className="material-symbols-outlined">add</span> Nuevo
        </Link>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Nombre</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Área</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant">Teléfono</th>
                <th className="p-md font-mono text-xs uppercase text-on-surface-variant text-right">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {empleados.map(e => (
                <tr key={e.id_empleado} className="hover:bg-surface-container-low transition-colors">
                  <td className="p-md text-sm font-medium">{e.nombre}</td>
                  <td className="p-md text-sm text-on-surface-variant">{e.area || '-'}</td>
                  <td className="p-md text-sm text-on-surface-variant">{e.telefono || '-'}</td>
                  <td className="p-md text-right">
                    <span className={`text-[10px] font-black px-xs py-[1px] uppercase ${e.activo ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-outline-variant text-on-surface-variant'}`}>{e.activo ? 'Activo' : 'Inactivo'}</span>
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
