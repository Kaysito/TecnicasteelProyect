import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [nombre, setNombre] = useState('')
  const [plazo, setPlazo] = useState(1)
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  async function cargar() {
    try {
      const res = await api.get('/categorias')
      setCategorias(res.data.data)
    } catch (err) {
      setError('No se pudieron cargar las categorías.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => { cargar() }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setGuardando(true)
    try {
      await api.post('/categorias', { nombre, plazo_devolucion: plazo })
      setNombre('')
      setPlazo(1)
      cargar()
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo crear la categoría.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Categorías</h2>
        <p className="text-on-surface-variant text-sm">Define las categorías y su plazo de devolución por defecto</p>
      </div>

      {error && (
        <div role="alert" className="bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 flex flex-col sm:flex-row gap-md items-stretch sm:items-end rounded-xl animate-fade-in-up">
        <div className="flex-1 flex flex-col gap-1.5">
          <label htmlFor="cat-nombre" className="font-mono text-xs uppercase text-on-surface-variant">Nueva categoría *</label>
          <input id="cat-nombre" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" value={nombre} onChange={e => setNombre(e.target.value)} required placeholder="Nombre de la categoría" />
        </div>
        <div className="w-full sm:w-40 flex flex-col gap-1.5">
          <label htmlFor="cat-plazo" className="font-mono text-xs uppercase text-on-surface-variant">Plazo (días)</label>
          <input id="cat-plazo" className="w-full h-12 px-md bg-surface border border-outline-variant text-sm rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none transition-all" type="number" min="1" value={plazo} onChange={e => setPlazo(parseInt(e.target.value) || 1)} />
        </div>
        <button type="submit" disabled={guardando} className="flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg h-12 hover:bg-primary-container transition-all active:scale-95 disabled:opacity-60">
          {guardando ? (
            <span className="inline-block w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
          ) : (
            <>
              Agregar
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
            </>
          )}
        </button>
      </form>

      {cargando ? (
        <div className="flex justify-center p-md"><div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          {categorias.map((c, i) => (
            <div key={c.id_categoria} className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl hover:border-primary transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 40}ms` }}>
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">category</span>
                <p className="font-bold text-sm">{c.nombre}</p>
              </div>
              <p className="text-xs text-on-surface-variant mt-1 font-mono">Plazo: {c.plazo_devolucion} día(s)</p>
            </div>
          ))}
          {categorias.length === 0 && (
            <div className="md:col-span-2 bg-surface-container-lowest border border-outline-variant p-lg rounded-xl text-center text-on-surface-variant animate-fade-in-up">
              No hay categorías registradas.
            </div>
          )}
        </div>
      )}
    </div>
  )
}