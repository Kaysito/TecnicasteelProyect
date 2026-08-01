import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [nombre, setNombre] = useState('')
  const [plazo, setPlazo] = useState(1)

  useEffect(() => { api.get('/categorias').then(res => setCategorias(res.data.data)).catch(console.error) }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await api.post('/categorias', { nombre, plazo_devolucion: plazo })
      setNombre('')
      setPlazo(1)
      const res = await api.get('/categorias')
      setCategorias(res.data.data)
    } catch (err) { alert(err.response?.data?.mensaje || 'Error') }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Categorías</h2>
      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-lg flex gap-md items-end">
        <div className="flex-1 flex flex-col gap-xs">
          <label className="font-mono text-xs uppercase text-on-surface-variant">Nueva categoría</label>
          <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" value={nombre} onChange={e => setNombre(e.target.value)} required placeholder="Nombre de la categoría" />
        </div>
        <div className="w-32 flex flex-col gap-xs">
          <label className="font-mono text-xs uppercase text-on-surface-variant">Plazo (días)</label>
          <input className="w-full h-12 px-md bg-surface border border-outline-variant text-sm" type="number" min="1" value={plazo} onChange={e => setPlazo(parseInt(e.target.value) || 1)} />
        </div>
        <button type="submit" className="bg-primary text-on-primary px-lg py-md font-bold uppercase tracking-widest h-12">Agregar</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
        {categorias.map(c => (
          <div key={c.id_categoria} className="bg-surface-container-lowest border border-outline-variant p-md">
            <p className="font-bold text-sm">{c.nombre}</p>
            <p className="text-xs text-on-surface-variant">Plazo: {c.plazo_devolucion} día(s)</p>
          </div>
        ))}
      </div>
    </div>
  )
}
