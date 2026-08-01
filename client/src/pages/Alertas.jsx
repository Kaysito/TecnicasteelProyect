import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Alertas() {
  const [alertas, setAlertas] = useState([])
  useEffect(() => {
    api.get('/alertas').then(res => setAlertas(res.data.data)).catch(console.error)
  }, [])

  async function marcarLeida(id) {
    await api.patch(`/alertas/${id}/leer`)
    setAlertas(alertas.filter(a => a.id_alerta !== id))
  }

  return (
    <div className="space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Alertas</h2>
      <div className="space-y-md">
        {alertas.map(a => (
          <div key={a.id_alerta} className="bg-surface-container-lowest border border-outline-variant p-md flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{a.mensaje}</p>
              <p className="text-xs text-on-surface-variant font-mono">{new Date(a.created_at).toLocaleString()}</p>
            </div>
            <button className="text-primary font-mono text-xs uppercase hover:underline" onClick={() => marcarLeida(a.id_alerta)}>Marcar leída</button>
          </div>
        ))}
        {alertas.length === 0 && <p className="text-on-surface-variant text-sm">No hay alertas pendientes</p>}
      </div>
    </div>
  )
}
