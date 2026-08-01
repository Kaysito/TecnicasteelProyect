import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import QrScanner from '../QrScanner'

function extraerIdHerramienta(qrText) {
  try {
    const url = new URL(qrText)
    const partes = url.pathname.split('/').filter(Boolean)
    return partes[partes.length - 1] || null
  } catch {
    return null
  }
}

export default function Topbar() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()
  const [showScanner, setShowScanner] = useState(false)

  function handleScanSuccess(qrText) {
    const id = extraerIdHerramienta(qrText)
    setShowScanner(false)
    if (id) navigate(`/prestamos/nuevo?herramienta=${id}`)
    else alert('QR no válido. Se esperaba el código de una herramienta.')
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="flex justify-between items-center w-full px-lg h-16 sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
      <div className="flex items-center gap-lg flex-1">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input
            className="w-full pl-xl pr-md py-xs bg-surface-container-low border border-outline-variant text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Buscar herramientas, empleados..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-md ml-lg">
        <button className="bg-primary text-on-primary font-mono text-xs uppercase px-md py-xs flex items-center gap-xs active:opacity-80 transition-opacity" onClick={() => setShowScanner(true)}>
          <span className="material-symbols-outlined text-[18px]">qr_code_2</span>
          Scan QR
        </button>

        <button className="p-sm hover:bg-surface-container-high transition-colors relative">
          <span className="material-symbols-outlined text-primary">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
        </button>

        <button className="p-sm hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-primary">help_outline</span>
        </button>

        <div className="h-8 w-px bg-outline-variant mx-xs" />

        <div className="flex items-center gap-sm cursor-pointer" onClick={handleLogout}>
          <div className="w-8 h-8 bg-primary-fixed rounded-full flex items-center justify-center text-xs font-bold border border-outline">
            {usuario?.nombre?.charAt(0) || 'U'}
          </div>
          <div className="hidden sm:block">
            <p className="font-mono text-xs uppercase font-bold text-primary">{usuario?.nombre || 'Usuario'}</p>
            <p className="text-[10px] text-on-surface-variant uppercase leading-none">{usuario?.rol || 'Rol'}</p>
          </div>
        </div>
      </div>
      {showScanner && (
        <QrScanner
          onScanSuccess={handleScanSuccess}
          onClose={() => setShowScanner(false)}
        />
      )}
    </header>
  )
}
