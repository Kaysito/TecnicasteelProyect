import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Alertas() {
  const [alertas, setAlertas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  async function cargar() {
    setCargando(true)
    try {
      const res = await api.get('/alertas')
      setAlertas(res.data.data)
    } catch (err) {
      setError('No se pudieron cargar las alertas.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => { cargar() }, [])

  async function marcarLeida(id) {
    try {
      await api.patch(`/alertas/${id}/leer`)
      setAlertas(alertas.filter(a => a.id_alerta !== id))
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo marcar como leída.')
    }
  }

  async function marcarTodas() {
    for (const a of alertas) await api.patch(`/alertas/${a.id_alerta}/leer`)
    setAlertas([])
  }

  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <div>
          <h2 className="text-3xl font-semibold text-primary tracking-tight">Alertas</h2>
          <p className="text-on-surface-variant text-sm">{alertas.length} alerta(s) pendiente(s)</p>
        </div>
        {alertas.length > 0 && (
          <button className="text-primary font-mono text-xs uppercase hover:underline flex items-center gap-1" onClick={marcarTodas}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">done_all</span> Marcar todas como leídas
          </button>
        )}
      </div>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <div className="space-y-md">
        {alertas.map((a, i) => (
          <div key={a.id_alerta} className="bg-surface-container-lowest border border-outline-variant p-md flex items-center justify-between gap-md rounded-xl animate-fade-in-up hover:border-primary transition-colors" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex items-start gap-md">
              <span className="material-symbols-outlined text-yellow-600 mt-0.5" aria-hidden="true">warning</span>
              <div>
                <p className="text-sm font-medium">{a.mensaje}</p>
                <p className="text-xs text-on-surface-variant font-mono mt-0.5">{new Date(a.created_at).toLocaleString()}</p>
              </div>
            </div>
            <button className="text-primary font-mono text-xs uppercase hover:underline whitespace-nowrap" onClick={() => marcarLeida(a.id_alerta)}>Marcar leída</button>
          </div>
        ))}
        {!cargando && alertas.length === 0 && (
          <div className="bg-surface-container-lowest border border-outline-variant p-lg rounded-xl text-center text-on-surface-variant animate-fade-in-up">
            <span className="material-symbols-outlined text-4xl block mb-sm" aria-hidden="true">notifications_off</span>
            No hay alertas pendientes.
          </div>
        )}
        {cargando && <div className="flex justify-center p-md"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" /></div>}
      </div>
    </div>
  )
}