import { useState, useEffect } from 'react'
import api from '../services/api'

export default function GenerarQR() {
  const [herramientas, setHerramientas] = useState([])
  const [selected, setSelected] = useState('')
  const [qrUrl, setQrUrl] = useState('')

  useEffect(() => {
    api.get('/herramientas').then(res => setHerramientas(res.data.data)).catch(console.error)
  }, [])

  async function handleGenerate() {
    if (!selected) return
    try {
      const res = await api.post(`/herramientas/${selected}/qr`)
      setQrUrl(res.data.data.qr_code_url)
    } catch (err) { alert(err.response?.data?.mensaje || 'Error') }
  }

  return (
    <div className="max-w-xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Generación de Códigos QR</h2>
      <div className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        <div className="flex flex-col gap-xs">
          <label className="font-mono text-xs uppercase text-on-surface-variant">Seleccionar Herramienta</label>
          <select className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={selected} onChange={e => { setSelected(e.target.value); setQrUrl('') }}>
            <option value="">Seleccionar...</option>
            {herramientas.map(h => <option key={h.id_herramienta} value={h.id_herramienta}>{h.nombre} - #{h.id_herramienta}</option>)}
          </select>
        </div>
        <button className="bg-secondary-container text-on-secondary px-lg py-md font-bold uppercase tracking-widest" onClick={handleGenerate}>Generar Código QR</button>
        {qrUrl && (
          <div className="flex flex-col items-center gap-md pt-md border-t border-outline-variant">
            <img src={qrUrl} alt="Código QR" className="w-48 h-48 border border-outline-variant" />
            <p className="text-xs text-on-surface-variant">Código QR para identificación de la herramienta</p>
            <a href={qrUrl} download className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest text-sm">Descargar QR</a>
          </div>
        )}
      </div>
    </div>
  )
}
