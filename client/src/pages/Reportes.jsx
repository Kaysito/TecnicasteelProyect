import { useState, useEffect } from 'react'
import api from '../services/api'
import StatusBadge from '../components/StatusBadge'

const TIPOS = {
  prestamos: { label: 'Préstamos', icon: 'swap_horiz' },
  herramientas: { label: 'Herramientas', icon: 'build' },
  perdidas: { label: 'Pérdidas', icon: 'report' }
}

const COLUMNAS = {
  prestamos: [
    ['id_prestamo', 'ID'],
    ['herramienta_nombre', 'Herramienta'],
    ['empleado_nombre', 'Empleado'],
    ['fecha_prestamo', 'Préstamo'],
    ['fecha_devolucion_esperada', 'Dev. esperada'],
    ['estado', 'Estado']
  ],
  herramientas: [
    ['id_herramienta', 'ID'],
    ['nombre', 'Nombre'],
    ['categoria_nombre', 'Categoría'],
    ['cantidad_disponible', 'Disponibles'],
    ['total_prestamos', 'Préstamos'],
    ['estado', 'Estado']
  ],
  perdidas: [
    ['id_incidencia', 'ID'],
    ['herramienta_nombre', 'Herramienta'],
    ['descripcion', 'Descripción'],
    ['reportado_por_nombre', 'Reportó'],
    ['created_at', 'Fecha'],
    ['estado', 'Estado']
  ]
}

export default function Reportes() {
  const [tipo, setTipo] = useState('prestamos')
  const [data, setData] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setCargando(true)
    setError('')
    api.get(`/reportes/${tipo}`)
      .then(res => setData(res.data.data))
      .catch(() => setError('No se pudo generar el reporte.'))
      .finally(() => setCargando(false))
  }, [tipo])

  const columnas = COLUMNAS[tipo] || []

  return (
    <div className="space-y-lg">
      {/* Encabezado */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-md shadow-primary/25">
            <span className="material-symbols-outlined text-xl">analytics</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-primary tracking-tight">Reportes Analíticos</h2>
            <p className="text-sm text-on-surface-variant">{data.length} registro(s) en el reporte</p>
          </div>
        </div>

        {/* Segmented control */}
        <div className="inline-flex items-center gap-1 bg-surface-container-low rounded-xl p-1 w-fit" role="tablist" aria-label="Tipo de reporte">
          {Object.entries(TIPOS).map(([key, t]) => {
            const activo = tipo === key
            return (
              <button
                key={key}
                role="tab"
                aria-selected={activo}
                onClick={() => setTipo(key)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activo
                    ? 'bg-surface-container-lowest text-primary shadow-md shadow-black/5'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true" style={activo ? { fontVariationSettings: "'FILL' 1" } : undefined}>{t.icon}</span>
                <span className="font-mono text-xs uppercase tracking-wider">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {error && (
        <div role="alert" className="bg-red-50 text-red-700 p-4 text-sm border border-red-200 rounded-xl animate-fade-in">
          {error}
        </div>
      )}

      {/* Tabla */}
      <div className="bg-surface-container-lowest border border-outline-variant overflow-hidden rounded-2xl shadow-sm" key={tipo}>
        {cargando ? (
          <div className="flex justify-center p-10"><div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" /></div>
        ) : data.length === 0 ? (
          <div className="py-16 text-center text-on-surface-variant animate-fade-in">
            <span className="material-symbols-outlined text-5xl block mx-auto text-outline/60" aria-hidden="true">{TIPOS[tipo].icon}</span>
            <p className="mt-3 text-sm">No hay datos para este reporte.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-surface-container-low/70 border-b border-outline-variant/60">
                  {columnas.map(([, label]) => (
                    <th key={label} className="px-4 py-3.5 font-mono text-[11px] uppercase tracking-wider text-on-surface-variant whitespace-nowrap">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {data.map((row, i) => (
                  <tr key={i} className="hover:bg-surface-container-low/60 transition-colors animate-fade-in-up" style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}>
                    {columnas.map(([campo, label]) => {
                      let val = row[campo]
                      if ((campo === 'fecha_prestamo' || campo === 'fecha_devolucion_esperada' || campo === 'created_at') && val) {
                        val = new Date(val).toLocaleDateString()
                      }
                      if (campo === 'estado') {
                        return (
                          <td key={label} className="px-4 py-3">
                            <StatusBadge estado={val} />
                          </td>
                        )
                      }
                      const esId = campo === 'id_prestamo' || campo === 'id_herramienta' || campo === 'id_incidencia'
                      return (
                        <td key={label} className={`px-4 py-3 text-sm ${esId ? 'font-mono text-primary font-semibold' : 'text-on-surface'}`}>
                          {String(val ?? '-')}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}