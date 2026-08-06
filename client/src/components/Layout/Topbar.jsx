import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import QrScanner from '../QrScanner'
import api from '../../services/api'

const iconoRol = {
  administrador: 'admin_panel_settings',
  encargado: 'supervisor_account',
  operario: 'construction'
}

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
  const [noLeidas, setNoLeidas] = useState(0)

  // Búsqueda global
  const [termino, setTermino] = useState('')
  const [resultados, setResultados] = useState({ herramientas: [], empleados: [] })
  const [buscando, setBuscando] = useState(false)
  const [focus, setFocus] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    api.get('/alertas/contar')
      .then(res => setNoLeidas(res.data.data?.total || 0))
      .catch(() => {})
  }, [])

  useEffect(() => {
    const term = termino.trim().toLowerCase()
    if (term.length < 2) { setResultados({ herramientas: [], empleados: [] }); setBuscando(false); return }
    setBuscando(true)
    const t = setTimeout(async () => {
      try {
        const [herrs, emps] = await Promise.all([
          api.get('/herramientas', { params: term ? { busqueda: term } : {} }),
          api.get('/empleados')
        ])
        const herramientas = (herrs.data?.data || []).slice(0, 5)
        const empleados = (emps.data?.data || []).filter(e =>
          e.nombre?.toLowerCase().includes(term) || e.area?.toLowerCase().includes(term)
        ).slice(0, 5)
        setResultados({ herramientas, empleados })
      } catch {
        setResultados({ herramientas: [], empleados: [] })
      } finally {
        setBuscando(false)
      }
    }, 300)
    return () => clearTimeout(t)
  }, [termino])

  useEffect(() => {
    function cerrar(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) setFocus(false)
    }
    document.addEventListener('mousedown', cerrar)
    return () => document.removeEventListener('mousedown', cerrar)
  }, [])

  const hayResultados = resultados.herramientas.length > 0 || resultados.empleados.length > 0
  const dropdownAbierto = focus && termino.trim().length >= 2

  function irA(ruta) {
    setTermino('')
    setFocus(false)
    navigate(ruta)
  }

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
    <header className="sticky top-0 z-40 w-full bg-surface-container-lowest border-b border-outline-variant/60 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        {/* Búsqueda global */}
        <div className="relative flex-1 max-w-md" ref={searchRef}>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none" aria-hidden="true">search</span>
            <input
              className="w-full h-10 pl-11 pr-10 bg-surface-container-low border border-outline-variant rounded-xl text-sm placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Buscar herramientas, empleados..."
              type="text"
              value={termino}
              onChange={e => setTermino(e.target.value)}
              onFocus={() => setFocus(true)}
              aria-label="Búsqueda global"
            />
            {termino && (
              <button onClick={() => { setTermino(''); setResultados({ herramientas: [], empleados: [] }); setFocus(true) }} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors" aria-label="Limpiar búsqueda">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}
          </div>

          {dropdownAbierto && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-surface-container-lowest border border-outline-variant/60 rounded-xl shadow-2xl shadow-black/10 overflow-hidden animate-fade-in z-50">
              <div className="max-h-96 overflow-y-auto">
                {buscando && (
                  <div className="flex items-center gap-3 px-4 py-4 text-sm text-on-surface-variant">
                    <span className="inline-block w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                    Buscando...
                  </div>
                )}

                {!buscando && hayResultados && (
                  <div className="py-2">
                    {resultados.herramientas.length > 0 && (
                      <div>
                        <p className="px-4 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-on-surface-variant/70">Herramientas</p>
                        {resultados.herramientas.map(h => (
                          <button key={h.id_herramienta} onMouseDown={() => irA(`/inventario?busqueda=${encodeURIComponent(h.nombre)}`)} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-surface-container-low transition-colors text-left" role="option">
                            <span className="material-symbols-outlined text-xl text-primary shrink-0" aria-hidden="true">inventory_2</span>
                            <span className="flex-1 min-w-0">
                              <span className="block truncate font-medium">{h.nombre}</span>
                              <span className="block text-xs text-on-surface-variant">#{h.id_herramienta} · {h.categoria_nombre || 'Sin categoría'} · {h.estado}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    {resultados.empleados.length > 0 && (
                      <div className={resultados.herramientas.length > 0 ? 'border-t border-outline-variant/60 mt-1' : ''}>
                        <p className="px-4 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.2em] text-on-surface-variant/70">Empleados</p>
                        {resultados.empleados.map(e => (
                          <button key={e.id_empleado} onMouseDown={() => irA(`/empleados?busqueda=${encodeURIComponent(e.nombre)}`)} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-surface-container-low transition-colors text-left">
                            <span className="material-symbols-outlined text-xl text-primary shrink-0" aria-hidden="true">badge</span>
                            <span className="flex-1 min-w-0">
                              <span className="block truncate font-medium">{e.nombre}</span>
                              <span className="block text-xs text-on-surface-variant">{e.area || 'Sin área'}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {!buscando && !hayResultados && (
                  <div className="px-4 py-3 text-sm text-on-surface-variant">Sin resultados para "{termino}".</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Acciones */}
        <div className="ml-auto flex items-center gap-1.5">
          <button title="Escanear código QR" onClick={() => setShowScanner(true)} className="flex items-center gap-2 h-10 px-3 rounded-xl bg-secondary-container text-on-secondary font-mono text-xs uppercase tracking-wider hover:opacity-90 hover:scale-[1.02] active:scale-95 transition-all">
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>qr_code_2</span>
            <span className="hidden sm:inline">Scan QR</span>
          </button>

          <button title="Notificaciones" onClick={() => navigate('/alertas')} className="relative flex items-center justify-center h-10 w-10 rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-primary transition-all">
            <span className="material-symbols-outlined text-primary text-[22px]">notifications</span>
            {noLeidas > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-error text-on-error text-[10px] font-bold rounded-full ring-2 ring-surface-container-lowest animate-scale-in">{noLeidas > 9 ? '9+' : noLeidas}</span>
            )}
          </button>

          <button title="Ayuda" onClick={() => navigate('/ayuda')} className="flex items-center justify-center h-10 w-10 rounded-xl text-on-surface-variant hover:bg-surface-container-high hover:text-primary transition-all">
            <span className="material-symbols-outlined text-[22px]">help_outline</span>
          </button>

          <div className="h-8 w-px bg-outline-variant/70 mx-1" aria-hidden="true" />

          <div className="group relative">
            <button className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-xl hover:bg-surface-container-low transition-colors" onClick={handleLogout} title="Cerrar sesión">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-container text-sm font-bold text-on-primary shadow-md shadow-primary/25 ring-2 ring-white">
                {usuario?.nombre?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <p className="font-mono text-xs font-bold text-primary">{usuario?.nombre || 'Usuario'}</p>
                <p className="text-[10px] text-on-surface-variant uppercase capitalize">{usuario?.rol || 'Rol'}</p>
              </div>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant hidden md:inline">expand_more</span>
            </button>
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