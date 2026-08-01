import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Reportes() {
  const [tipo, setTipo] = useState('prestamos')
  const [data, setData] = useState([])

  useEffect(() => {
    api.get(`/reportes/${tipo}`).then(res => setData(res.data.data)).catch(console.error)
  }, [tipo])

  return (
    <div className="space-y-lg">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Reportes Analíticos</h2>
        <select className="border border-outline-variant bg-surface-container-low px-md py-sm text-sm" value={tipo} onChange={e => setTipo(e.target.value)}>
          <option value="prestamos">Préstamos</option>
          <option value="herramientas">Herramientas</option>
          <option value="perdidas">Pérdidas</option>
        </select>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                {data.length > 0 && Object.keys(data[0]).slice(0, 5).map(key => (
                  <th key={key} className="p-md font-mono text-xs uppercase text-on-surface-variant">{key.replace(/_/g, ' ')}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {data.map((row, i) => (
                <tr key={i} className="hover:bg-surface-container-low transition-colors">
                  {Object.values(row).slice(0, 5).map((val, j) => (
                    <td key={j} className="p-md text-sm">{String(val || '-')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
