import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import QrScanner from '../QrScanner'

const links = [
  { to: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { to: '/inventario', icon: 'inventory_2', label: 'Inventario' },
  { to: '/prestamos/nuevo', icon: 'handyman', label: 'Préstamos' },
  { to: '/devoluciones/nueva', icon: 'assignment_return', label: 'Devoluciones' },
  { to: '/empleados', icon: 'badge', label: 'Empleados' },
  { to: '/mantenimiento', icon: 'settings_suggest', label: 'Mantenimiento' },
  { to: '/incidencias', icon: 'report_problem', label: 'Incidencias' },
  { to: '/reportes', icon: 'analytics', label: 'Reportes' }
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
    <aside className="hidden md:flex flex-col h-full py-lg w-[280px] h-screen fixed left-0 top-0 bg-surface-container-lowest border-r border-outline-variant z-50">
      <div className="px-lg mb-xl">
        <div className="flex items-center gap-sm">
          <div className="bg-primary p-xs rounded">
            <span className="material-symbols-outlined text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              precision_manufacturing
            </span>
          </div>
          <div>
            <h1 className="font-bold text-primary uppercase leading-none text-lg">Tecnicasteel</h1>
            <p className="text-[10px] font-mono text-on-surface-variant opacity-70 tracking-widest uppercase">Industrial Control</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-xs overflow-y-auto scroll-hide">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-md px-lg py-sm font-mono text-xs uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'border-l-4 border-secondary-container text-primary bg-surface-container'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`
            }
          >
            <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-lg space-y-md">
        <button className="w-full bg-secondary-container text-on-secondary font-mono text-xs uppercase py-md px-md flex items-center justify-center gap-sm active:opacity-80 transition-opacity" onClick={() => setShowScanner(true)}>
          <span className="material-symbols-outlined">qr_code_scanner</span>
          Escaneo Rápido
        </button>

        <div className="pt-lg border-t border-outline-variant space-y-xs">
          <NavLink to="/configuracion" className="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-container-low transition-all duration-200">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-mono text-xs uppercase">Configuración</span>
          </NavLink>
          <NavLink to="/ayuda" className="flex items-center gap-md px-md py-sm text-on-surface-variant hover:bg-surface-container-low transition-all duration-200">
            <span className="material-symbols-outlined">help_outline</span>
            <span className="font-mono text-xs uppercase">Ayuda</span>
          </NavLink>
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
