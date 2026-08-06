import { useAuth } from '../context/AuthContext'

export default function Perfil() {
  const { usuario } = useAuth()

  const filas = [
    ['email', usuario?.email],
    ['rol', usuario?.rol]
  ]

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Mi Perfil</h2>
      <div className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 rounded-xl space-y-6 animate-fade-in-up">
        <div className="flex items-center gap-lg">
          <div className="w-20 h-20 bg-primary-fixed rounded-full flex items-center justify-center text-3xl font-bold border border-outline animate-scale-in">
            {usuario?.nombre?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="space-y-0.5">
            <p className="text-xl font-bold text-primary">{usuario?.nombre || 'Usuario'}</p>
            <p className="text-sm text-on-surface-variant font-mono">{usuario?.email}</p>
            <span className="font-mono text-xs uppercase bg-primary-container text-on-primary px-sm py-xs mt-1 inline-block rounded">{usuario?.rol}</span>
          </div>
        </div>
        <div className="border-t border-outline-variant pt-4 space-y-2">
          {filas.map(([label, valor]) => (
            <div key={label} className="flex justify-between text-sm py-1.5">
              <span className="text-on-surface-variant capitalize">{label}</span>
              <strong className="font-mono">{valor || '-'}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}