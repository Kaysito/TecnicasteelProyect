import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { Package, CheckCircle, AlertTriangle, Wrench, Hand, TrendingUp, ClipboardList } from 'lucide-react'
import api from '../services/api'

const COLORS = ['#f97316', '#2563eb', '#10b981', '#ef4444', '#8b5cf6']

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState({ resumen: {}, categorias: [], alertas: [], top_herramientas: [], prestamos_recientes: [] })

  useEffect(() => { fetchDashboard() }, [])

  async function fetchDashboard() {
    try {
      setLoading(true)
      const res = await api.get('/dashboard')
      setData(res.data.data || res.data)
      setError(null)
    } catch (err) { setError('No se pudo cargar el dashboard') }
    finally { setLoading(false) }
  }

  if (loading) return <div className="flex justify-center py-12"><div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full" /></div>
  if (error) return (
    <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 p-6 max-w-xl rounded-lg animate-fade-in">
      <p className="font-bold">{error}</p>
      <button onClick={fetchDashboard} className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">Reintentar</button>
    </div>
  )

  const { resumen, categorias, alertas, top_herramientas, prestamos_recientes } = data
  const pieData = [
    { name: 'Disponibles', value: resumen.disponibles || 0 },
    { name: 'En préstamo', value: resumen.prestadas || 0 },
    { name: 'Mantenimiento', value: resumen.mantenimiento || 0 }
  ]

  const estadoBadge = (estado) => {
    if (estado === 'activo') return 'bg-yellow-100 text-yellow-800 border border-yellow-200'
    if (estado === 'devuelto') return 'bg-green-100 text-green-800 border border-green-200'
    if (estado === 'vencido') return 'bg-red-100 text-red-700 border border-red-200'
    return 'bg-gray-100 text-gray-700 border border-gray-200'
  }

  const metricas = [
    { label: 'Total Activos', valor: resumen.total || 0, color: 'bg-blue-500', icon: Package },
    { label: 'Disponibles', valor: resumen.disponibles || 0, color: 'bg-green-500', icon: CheckCircle },
    { label: 'En Préstamo', valor: resumen.prestadas || 0, color: 'bg-orange-500', icon: Hand },
    { label: 'Vencidos', valor: resumen.vencidas || 0, color: 'bg-red-500', icon: AlertTriangle }
  ]

  return (
    <div className="space-y-6 max-w-[1600px] p-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-400">Monitoreo en tiempo real - Tecnicasteel</p>
        </div>
        <button onClick={fetchDashboard} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition flex items-center gap-2">
          <TrendingUp className="w-4 h-4" /> Actualizar
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricas.map((m, i) => (
          <div key={m.label} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 flex flex-col relative overflow-hidden rounded-xl shadow-sm animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${m.color}`}></div>
            <span className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wider">{m.label}</span>
            <div className="flex items-end justify-between mt-2">
              <span className="text-4xl font-bold text-gray-900 dark:text-white">{m.valor}</span>
              <m.icon className={`w-8 h-8 ${m.color.replace('bg-', 'text-')}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Herramientas por Categoría</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categorias}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="nombre" tick={{ fontSize: 12 }} stroke="#6b7280" />
                  <YAxis allowDecimals={false} stroke="#6b7280" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="total" name="Total" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="en_uso" name="En uso" fill="#f97316" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/prestamos/nuevo" className="bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300 p-6 rounded-xl hover:scale-[1.02] transition-transform flex flex-col border border-orange-200 dark:border-orange-800">
              <Hand className="w-8 h-8 mb-4" />
              <h4 className="text-lg font-bold leading-tight">Registrar Préstamo</h4>
              <p className="text-xs opacity-80 uppercase mt-2">Registrar salida de herramientas</p>
            </Link>
            <Link to="/devoluciones/nueva" className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-6 rounded-xl hover:scale-[1.02] transition-transform flex flex-col border border-blue-200 dark:border-blue-800">
              <CheckCircle className="w-8 h-8 mb-4" />
              <h4 className="text-lg font-bold leading-tight">Registrar Devolución</h4>
              <p className="text-xs opacity-80 uppercase mt-2">Procesar reingreso</p>
            </Link>
            <div className="bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 p-6 rounded-xl border border-gray-200 dark:border-gray-600 flex flex-col">
              <Wrench className="w-8 h-8 mb-4" />
              <h4 className="text-lg font-bold leading-tight">{resumen.prestamos_hoy || 0} préstamos hoy</h4>
              <p className="text-xs opacity-80 uppercase mt-2">Movimientos registrados</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Distribución del Inventario</h3>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                    {pieData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2 uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4 text-red-500" /> Alertas ({alertas.length})
              </h3>
              <Link to="/alertas" className="text-sm text-orange-600 hover:underline">Ver todas</Link>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700 overflow-y-auto max-h-[280px]">
              {alertas.length === 0 ? (
                <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">Sin alertas pendientes</div>
              ) : alertas.map(a => (
                <div key={a.id_alerta} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{a.mensaje || 'Préstamo vencido'}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{a.empleado} - vence {new Date(a.fecha_devolucion_esperada).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2 uppercase tracking-wider">
              <ClipboardList className="w-4 h-4 text-orange-500" /> Préstamos Recientes
            </h3>
            <Link to="/historial" className="text-sm text-orange-600 hover:underline">Ver historial</Link>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-700 overflow-y-auto max-h-[300px]">
            {prestamos_recientes.length === 0 ? (
              <div className="p-4 text-sm text-gray-500 dark:text-gray-400 text-center">Aún no hay préstamos registrados</div>
            ) : prestamos_recientes.map(p => (
              <div key={p.id_prestamo} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${p.estado === 'activo' ? 'bg-yellow-100 text-yellow-700' : p.estado === 'devuelto' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{p.herramienta_nombre}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{p.empleado_nombre} · {new Date(p.fecha_prestamo).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${estadoBadge(p.estado)}`}>{p.estado}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Wrench className="w-6 h-6 text-orange-500" /> Herramientas Más Utilizadas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {top_herramientas.length === 0 && <p className="text-gray-500 dark:text-gray-400 text-sm col-span-5 text-center">Sin datos aún</p>}
            {top_herramientas.map((h, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 p-4 rounded-lg text-center hover:scale-[1.04] hover:shadow-md transition-transform duration-200">
                <Wrench className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                <p className="font-semibold text-gray-900 dark:text-white text-sm truncate" title={h.nombre}>{h.nombre}</p>
                <p className="text-2xl font-bold text-orange-600 mt-1">{h.veces_prestada}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">préstamos</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
