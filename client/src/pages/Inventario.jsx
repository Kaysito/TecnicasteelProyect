import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'

export default function Inventario() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const [herramientas, setHerramientas] = useState([])
  const [busqueda, setBusqueda] = useState(() => searchParams.get('busqueda') || '')
  const [filtroEstado, setFiltroEstado] = useState(() => searchParams.get('estado') || '')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const params = {}
    if (filtroEstado) params.estado = filtroEstado
    if (busqueda) params.busqueda = busqueda
    setCargando(true)
    api.get('/herramientas', { params })
      .then(res => setHerramientas(res.data.data))
      .catch(() => setError('No se pudieron cargar las herramientas.'))
      .finally(() => setCargando(false))
  }, [busqueda, filtroEstado])

  function cambiarBusqueda(v) {
    setBusqueda(v)
    const p = {}
    if (v) p.busqueda = v
    if (filtroEstado) p.estado = filtroEstado
    setSearchParams(p, { replace: true })
  }

  const disponibles = herramientas.filter(h => h.estado === 'disponible').length
  const prestadas = herramientas.filter(h => h.estado === 'prestada').length
  const enMantenimiento = herramientas.filter(h => h.estado === 'mantenimiento').length

  const stats = [
    { label: 'Disponibles', valor: disponibles, icono: 'check_circle', ratio: herramientas.length ? Math.round((disponibles / herramientas.length) * 100) : 0, grad: 'from-green-500/90 to-emerald-600', iconoColor: 'text-green-100', barra: 'bg-green-500' },
    { label: 'Prestadas', valor: prestadas, icono: 'swap_horiz', ratio: herramientas.length ? Math.round((prestadas / herramientas.length) * 100) : 0, grad: 'from-amber-500 to-orange-600', iconoColor: 'text-amber-100', barra: 'bg-amber-400' },
    { label: 'Mantenimiento', valor: enMantenimiento, icono: 'build', ratio: herramientas.length ? Math.round((enMantenimiento / herramientas.length) * 100) : 0, grad: 'from-primary to-primary-container', iconoColor: 'text-sky-100', barra: 'bg-primary' }
  ]

  const iconosPorCategoria = {
    'herramienta': 'handyman',
    'eléctrica': 'bolt',
    'manual': 'construction',
    'seguridad': 'shield',
    'medición': 'straighten'
  }

  return (
    <div className="space-y-lg">
      {/* Encabezado + filtros */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-md shadow-primary/25">
              <span className="material-symbols-outlined text-xl">inventory_2</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary tracking-tight">Inventario General</h2>
              <p className="text-sm text-on-surface-variant">{herramientas.length} herramienta(s) en vista</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none" aria-hidden="true">search</span>
            <input
              className="h-11 w-full sm:w-60 pl-10 pr-3 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Buscar herramientas..."
              aria-label="Buscar herramientas"
              value={busqueda}
              onChange={e => cambiarBusqueda(e.target.value)}
            />
          </div>
          <select
            className="h-11 border border-outline-variant bg-surface-container-lowest px-4 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            aria-label="Filtrar por estado"
            value={filtroEstado}
            onChange={e => setFiltroEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="disponible">Disponible</option>
            <option value="prestada">Prestada</option>
            <option value="mantenimiento">Mantenimiento</option>
          </select>
        </div>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${s.grad} p-5 text-white shadow-lg shadow-black/10 animate-fade-in-up`} style={{ animationDelay: `${i * 60}ms` }}>
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" aria-hidden="true" />
            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white/80">{s.label}</p>
                <p className="mt-1 text-4xl font-bold">{s.valor}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm ${s.iconoColor}`}>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{s.icono}</span>
              </div>
            </div>
            <div className="relative mt-4">
              <div className="h-1.5 w-full rounded-full bg-white/25">
                <div className={`h-1.5 rounded-full ${s.barra}`} style={{ width: `${s.ratio}%` }} />
              </div>
              <p className="mt-1.5 text-xs text-white/70">{s.ratio}% del inventario</p>
            </div>
          </div>
        ))}
      </div>

      {error && (
        <div role="alert" className="bg-red-50 text-red-700 p-4 text-sm border border-red-200 rounded-xl animate-fade-in">
          {error}
        </div>
      )}

      {/* Lista de herramientas */}
      {cargando ? (
        <div className="flex justify-center p-10"><div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" /></div>
      ) : herramientas.length === 0 ? (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-2xl py-16 text-center text-on-surface-variant animate-fade-in">
          <span className="material-symbols-outlined text-5xl block mx-auto text-outline/60" aria-hidden="true">inventory_2</span>
          <p className="mt-3 text-sm">{busqueda || filtroEstado ? 'Sin resultados con los filtros actuales.' : 'Sin herramientas registradas.'}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {herramientas.map((h, i) => {
            const stock = h.cantidad_total > 0 ? Math.round((h.cantidad_disponible / h.cantidad_total) * 100) : 0
            const icono = iconosPorCategoria[(h.categoria_nombre || '').toLowerCase()] || 'precision_manufacturing'
            const colorBarra = stock > 50 ? 'bg-green-500' : stock > 0 ? 'bg-amber-400' : 'bg-red-500'
            return (
              <div key={h.id_herramienta} role="link" tabIndex={0} aria-label={`Prestar ${h.nombre}`} onClick={() => navigate(`/prestamos/nuevo?herramienta=${h.id_herramienta}`)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate(`/prestamos/nuevo?herramienta=${h.id_herramienta}`) } }} className="group cursor-pointer rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm hover:shadow-xl hover:-translate-y-0.5 hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none transition-all duration-200 animate-fade-in-up" style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}>
                <div className="flex items-start justify-between items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-fixed/50 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-on-primary">
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>{icono}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-on-surface truncate">{h.nombre}</h3>
                    </div>
                    <p className="text-xs text-on-surface-variant font-mono">#{h.id_herramienta} · {h.categoria_nombre}</p>
                  </div>
                  <StatusBadge estado={h.estado} />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-xs text-on-surface-variant">Disponible</span>
                    <span className="font-mono text-sm font-semibold text-primary">{h.cantidad_disponible} / {h.cantidad_total}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-black/5">
                    <div className={`h-2 rounded-full ${colorBarra} transition-all duration-500`} style={{ width: `${stock}%` }} />
                  </div>
                </div>

                {h.ubicacion && (
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">location_on</span>
                    {h.ubicacion}
                  </div>
                )}

                <div className="mt-3 flex items-center justify-end gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Prestar
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}