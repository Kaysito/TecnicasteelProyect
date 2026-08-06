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
    if (!email || !password) {
      setError('Ingresa tu correo y contraseña para continuar.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.mensaje || 'No se pudo iniciar sesión. Verifica tus credenciales.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 md:p-6 industrial-grid relative overflow-hidden bg-background">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary-container rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-secondary-container rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[440px] rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-xl p-6 md:p-8 flex flex-col gap-6 animate-fade-in-up">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-on-primary text-[32px]" aria-hidden="true">factory</span>
            </div>
            <span className="text-3xl font-black text-primary tracking-tighter">Tecnicasteel</span>
          </div>
          <h1 className="text-2xl font-semibold text-on-surface">Control Industrial</h1>
          <p className="text-sm text-on-surface-variant max-w-[300px]">Inicie sesión para acceder al panel de gestión de inventario y herramientas.</p>
        </div>

        <div
          role="alert"
          aria-live="polite"
          className={
            error
              ? 'bg-error-container text-on-error-container p-3 md:p-md text-sm border border-error rounded-lg animate-fade-in'
              : 'hidden'
          }
        >
          {error}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-email" className="font-mono text-xs uppercase text-on-surface-variant px-1">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" aria-hidden="true">mail</span>
              <input
                id="login-email"
                name="email"
                className="w-full h-12 pl-11 pr-4 bg-surface border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none font-sans text-sm rounded-lg transition-all placeholder:text-outline"
                placeholder="usuario@tecnicasteel.com"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center px-1">
              <label htmlFor="login-password" className="font-mono text-xs uppercase text-on-surface-variant">
                Contraseña
              </label>
              <a className="font-mono text-xs uppercase text-secondary hover:underline focus-visible:underline rounded transition-colors" href="#">
                ¿Olvidó su clave?
              </a>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" aria-hidden="true">lock</span>
              <input
                id="login-password"
                name="password"
                className="w-full h-12 pl-12 pr-12 bg-surface border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/30 outline-none font-sans text-sm rounded-lg transition-all placeholder:text-outline"
                placeholder="••••••••"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                aria-describedby="password-hint"
              />
              <button
                type="button"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container-high rounded-lg transition-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none active:scale-95"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={showPassword}
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">{showPassword ? 'visibility_off' : 'visibility'}</span>
              </button>
            </div>
            <p id="password-hint" className="text-[11px] text-on-surface-variant/70 px-1">La contraseña se mantiene cifrada.</p>
          </div>

          <div className="flex items-center gap-2 px-1 -mt-1">
            <input
              className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary focus-visible:outline-none"
              id="remember"
              type="checkbox"
            />
            <label className="text-sm text-on-surface-variant cursor-pointer select-none" htmlFor="remember">
              Recordar mi sesión
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full h-14 bg-primary text-on-primary font-bold uppercase tracking-widest rounded-lg hover:bg-primary-container active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            {loading ? (
              <>
                <span className="inline-block w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" aria-hidden="true"></span>
                Ingresando...
              </>
            ) : (
              <>
                Ingresar al Sistema
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform" aria-hidden="true">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        <div className="flex flex-col gap-3 pt-5 border-t border-outline-variant">
          <p className="text-center text-sm text-on-surface-variant">¿Nuevo en el taller?</p>
          <button className="w-full h-12 rounded-lg border-2 border-primary text-primary font-bold uppercase tracking-widest hover:bg-surface-container active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none">
            <span className="material-symbols-outlined" aria-hidden="true">qr_code_scanner</span>
            Escaneo Rápido
          </button>
        </div>
      </div>

      <div className="fixed bottom-4 w-full flex justify-center pointer-events-none px-4">
        <div className="flex items-center gap-5 animate-fade-in" style={{ animationDelay: '300ms' }}>
          <div className="flex flex-col items-center">
            <span className="font-mono text-xs text-outline uppercase">Versión</span>
            <span className="font-mono text-xs text-on-surface-variant">v1.0.0-BETA</span>
          </div>
          <div className="h-8 w-px bg-outline-variant" aria-hidden="true"></div>
          <div className="flex flex-col items-center">
            <span className="font-mono text-xs text-outline uppercase">Estado</span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-secondary-container rounded-full animate-pulse" aria-hidden="true"></div>
              <span className="font-mono text-xs text-on-surface-variant">SISTEMA ACTIVO</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}