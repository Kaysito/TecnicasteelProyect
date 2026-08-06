import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import QrScanner from '../QrScanner'

const principal = [
  { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/inventario', icon: 'inventory_2', label: 'Inventario' },
  { to: '/prestamos/nuevo', icon: 'handyman', label: 'Préstamos' },
  { to: '/devoluciones/nueva', icon: 'assignment_return', label: 'Devoluciones' },
  { to: '/empleados', icon: 'badge', label: 'Empleados' }
]

const operaciones = [
  { to: '/mantenimientos', icon: 'settings_suggest', label: 'Mantenimiento' },
  { to: '/incidencias', icon: 'report_problem', label: 'Incidencias' },
  { to: '/reportes', icon: 'analytics', label: 'Reportes' }
]

const extra = [
  { to: '/configuracion', icon: 'settings', label: 'Configuración' },
  { to: '/ayuda', icon: 'help_outline', label: 'Ayuda' }
]

function extraerIdHerramienta(qrText) {
  try {
    const url = new URL(qrText)
    const partes = url.pathname.split('/').filter(Boolean)
    return partes[partes.length - 1] || null
  } catch {
    return null
  }
}

function NavGrupo({ titulo, items }) {
  return (
    <div>
      <p className="px-lg mb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-on-surface-variant/60">{titulo}</p>
      <div className="relative space-y-1">
        {items.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'text-sky-600 font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low active:scale-[0.98]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-full bg-primary shadow-[0_0_10px_rgba(0,32,70,0.6)]" />
                )}
                <span
                  className={`material-symbols-outlined text-[20px] transition-colors duration-200 ${
                    isActive ? 'text-secondary-container' : 'text-on-surface-variant group-hover:text-secondary-container'
                  }`}
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {link.icon}
                </span>
                {link.label}
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-secondary-container animate-pulse" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default function Sidebar() {
  const { usuario } = useAuth()
  const navigate = useNavigate()
  const [showScanner, setShowScanner] = useState(false)

  function handleScanSuccess(qrText) {
    const id = extraerIdHerramienta(qrText)
    setShowScanner(false)
    if (id) navigate(`/prestamos/nuevo?herramienta=${id}`)
    else alert('QR no válido. Se esperaba el código de una herramienta.')
  }

  return (
    <aside className="hidden md:flex flex-col h-screen w-[280px] fixed left-0 top-0 z-50 bg-[linear-gradient(180deg,#f8faff_0%,#eef2fb_60%,#e9eef7_100%)] border-r border-outline-variant/60 shadow-[0_0_30px_rgba(0,0,0,0.08)]">
      {/* Marca */}
      <div className="px-lg py-lg border-b border-outline-variant/50">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-1 rounded-md bg-gradient-to-br from-secondary-container to-primary opacity-20" aria-hidden="true" />
            <div className="relative flex items-center justify-center h-10 w-10 rounded-md bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-md shadow-primary/30 ring-1 ring-white/20">
              <span className="material-symbols-outlined text-on-primary text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                precision_manufacturing
              </span>
            </div>
          </div>
          <div>
            <h1 className="font-bold text-primary uppercase leading-none text-lg tracking-tight">Tecnicasteel</h1>
            <p className="text-[10px] font-mono text-on-surface-variant tracking-[0.25em] uppercase mt-1">Industrial Control</p>
          </div>
        </div>
      </div>

      {/* Navegación */}
      <nav className="flex-1 overflow-y-auto scroll-hide px-3 py-4 space-y-6">
        <NavGrupo titulo="Principal" items={principal} />
        <NavGrupo titulo="Operaciones" items={operaciones} />
      </nav>

      {/* Pie */}
      <div className="mt-auto px-3 pb-4 space-y-4">
        <button className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-secondary-container via-secondary-container to-primary text-on-secondary font-mono text-xs uppercase py-3 px-3 flex items-center justify-center gap-2 shadow-lg shadow-secondary-container/40 hover:shadow-primary/40 hover:scale-[1.02] active:scale-95 transition-all duration-200" onClick={() => setShowScanner(true)}>
          <span className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" aria-hidden="true" />
          <span className="material-symbols-outlined relative" style={{ fontVariationSettings: "'FILL' 1" }}>qr_code_scanner</span>
          <span className="relative">Escaneo Rápido</span>
        </button>

        <div className="pt-4 border-t border-outline-variant/50 space-y-1">
          {extra.map(link => (
            <NavLink key={link.to} to={link.to} className="group flex items-center gap-3 px-3 py-2 rounded-xl font-mono text-xs uppercase tracking-wider text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all duration-200 active:scale-[0.98]">
              <span className="material-symbols-outlined text-[20px] group-hover:text-secondary-container transition-colors">{link.icon}</span>
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {showScanner && (
        <QrScanner
          onScanSuccess={handleScanSuccess}
          onClose={() => setShowScanner(false)}
        />
      )}
    </aside>
  )
}