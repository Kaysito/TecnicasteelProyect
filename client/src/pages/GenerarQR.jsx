import { useState, useEffect } from 'react'
import api from '../services/api'

export default function GenerarQR() {
  const [herramientas, setHerramientas] = useState([])
  const [selected, setSelected] = useState('')
  const [qrUrl, setQrUrl] = useState('')
  const [cargandoHerramientas, setCargandoHerramientas] = useState(true)
  const [generando, setGenerando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/herramientas')
      .then(res => setHerramientas(res.data.data))
      .catch(() => setError('No se pudieron cargar las herramientas.'))
      .finally(() => setCargandoHerramientas(false))
  }, [])

  async function handleGenerate() {
    if (!selected) { setError('Selecciona una herramienta primero.'); return }
    setError('')
    setGenerando(true)
    setQrUrl('')
    try {
      const res = await api.post(`/herramientas/${selected}/qr`)
      setQrUrl(res.data.data.qr_code_url)
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo generar el código QR.')
    } finally {
      setGenerando(false)
    }
  }

  const herramientaSel = herramientas.find(h => String(h.id_herramienta) === String(selected))

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Generación de Códigos QR</h2>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <div className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 space-y-4 rounded-xl animate-fade-in-up">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="qr-herramienta" className="font-mono text-xs uppercase text-on-surface-variant">Seleccionar Herramienta *</label>
          {cargandoHerramientas ? (
            <div className="h-12 flex items-center gap-2 px-md bg-surface border border-outline-variant rounded-lg text-sm text-on-surface-variant">
              <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
              Cargando herramientas...
            </div>
          ) : (
            <select id="qr-herramienta" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={selected} onChange={e => { setSelected(e.target.value); setQrUrl(''); setError('') }}>
              <option value="">Seleccionar...</option>
              {herramientas.map(h => <option key={h.id_herramienta} value={h.id_herramienta}>{h.nombre} - #{h.id_herramienta}</option>)}
            </select>
          )}
        </div>

        {herramientaSel && (
          <p className="text-xs text-on-surface-variant bg-surface-container rounded-lg p-3">
            <strong className="text-primary">Stock:</strong> {herramientaSel.cantidad_disponible}/{herramientaSel.cantidad_total} disponible(s) · <strong className="text-primary">Estado:</strong> {herramientaSel.estado}
          </p>
        )}

        <button
          onClick={handleGenerate}
          disabled={generando || !selected}
          className="flex items-center justify-center gap-2 bg-secondary-container text-on-secondary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:opacity-90 transition-all active:scale-95 disabled:opacity-50 w-full"
        >
          {generando ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-on-secondary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
              Generando...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">qr_code_2</span>
              Generar Código QR
            </>
          )}
        </button>

        {qrUrl && (
          <div className="flex flex-col items-center gap-md pt-4 border-t border-outline-variant animate-fade-in">
            <img src={qrUrl} alt="Código QR de la herramienta seleccionada" className="w-48 h-48 border border-outline-variant rounded-lg p-2 bg-white" />
            <p className="text-xs text-on-surface-variant">{herramientaSel?.nombre || ''} - QR para identificación</p>
            <a href={qrUrl} download className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest text-sm rounded-lg hover:bg-primary-container transition-all active:scale-95">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span> Descargar QR
            </a>
          </div>
        )}
      </div>
    </div>
  )
}