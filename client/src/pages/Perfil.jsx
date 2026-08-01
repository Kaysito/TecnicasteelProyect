import { useAuth } from '../context/AuthContext'

export default function Perfil() {
  const { usuario } = useAuth()

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Mi Perfil</h2>
      <div className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        <div className="flex items-center gap-lg">
          <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center text-3xl font-bold border border-outline">
            {usuario?.nombre?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-xl font-bold text-primary">{usuario?.nombre}</p>
            <p className="text-sm text-on-surface-variant">{usuario?.email}</p>
            <span className="font-mono text-xs uppercase bg-primary-container text-on-primary px-sm py-xs mt-xs inline-block">{usuario?.rol}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
