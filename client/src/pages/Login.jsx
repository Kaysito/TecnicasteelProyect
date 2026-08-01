import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-md industrial-grid relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-container rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-secondary-container rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[440px] bg-surface-container-lowest border border-outline-variant shadow-sm p-xl flex flex-col gap-lg">
        <div className="flex flex-col items-center gap-sm text-center">
          <div className="flex items-center gap-sm mb-md">
            <div className="w-12 h-12 bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-[32px]">factory</span>
            </div>
            <span className="text-3xl font-black text-primary tracking-tighter">Tecnicasteel</span>
          </div>
          <h1 className="text-2xl font-semibold text-on-surface">Control Industrial</h1>
          <p className="text-sm text-on-surface-variant max-w-[280px]">Inicie sesión para acceder al panel de gestión de inventario y herramientas.</p>
        </div>

        {error && (
          <div className="bg-error-container text-on-error-container p-md text-sm border border-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <label className="font-mono text-xs uppercase text-on-surface-variant px-xs">Correo Electrónico</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
              <input
                className="w-full h-12 pl-[48px] pr-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none font-sans text-sm transition-all"
                placeholder="usuario@tecnicasteel.com"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <div className="flex justify-between items-center px-xs">
              <label className="font-mono text-xs uppercase text-on-surface-variant">Contraseña</label>
              <a className="font-mono text-xs uppercase text-secondary hover:underline transition-all" href="#">¿Olvidó su clave?</a>
            </div>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock</span>
              <input
                className="w-full h-12 pl-[48px] pr-md bg-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none font-sans text-sm transition-all"
                placeholder="••••••••"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button type="button" className="absolute right-md top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" onClick={() => setShowPassword(!showPassword)}>
                <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-sm px-xs mt-xs">
            <input className="w-4 h-4 text-primary border-outline-variant focus:ring-primary" id="remember" type="checkbox" />
            <label className="text-sm text-on-surface-variant cursor-pointer" htmlFor="remember">Recordar mi sesión</label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-primary text-on-primary font-bold uppercase tracking-widest hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-md disabled:opacity-50"
          >
            {loading ? 'Ingresando...' : 'Ingresar al Sistema'}
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </button>
        </form>

        <div className="flex flex-col gap-md pt-md border-t border-outline-variant">
          <p className="text-center text-sm text-on-surface-variant">¿Nuevo en el taller?</p>
          <button className="w-full h-12 border-2 border-primary text-primary font-bold uppercase tracking-widest hover:bg-surface-container transition-all flex items-center justify-center gap-md">
            <span className="material-symbols-outlined">qr_code_scanner</span>
            Escaneo Rápido
          </button>
        </div>
      </div>

      <div className="fixed bottom-lg w-full flex justify-center pointer-events-none">
        <div className="flex items-center gap-xl">
          <div className="flex flex-col items-center">
            <span className="font-mono text-xs text-outline uppercase">Versión</span>
            <span className="font-mono text-xs text-on-surface-variant">v1.0.0-BETA</span>
          </div>
          <div className="h-8 w-px bg-outline-variant"></div>
          <div className="flex flex-col items-center">
            <span className="font-mono text-xs text-outline uppercase">Estado</span>
            <div className="flex items-center gap-xs">
              <div className="w-2 h-2 bg-secondary-container rounded-full animate-pulse"></div>
              <span className="font-mono text-xs text-on-surface-variant">SISTEMA ACTIVO</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
