import { useNavigate } from 'react-router-dom'

export default function RegistrarUsuario() {
  const navigate = useNavigate()
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Usuario</h2>
      <div className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 rounded-xl animate-fade-in-up">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-4xl text-primary" aria-hidden="true">lock_person</span>
          <div>
            <p className="font-semibold">Acción restringida</p>
            <p className="text-sm text-on-surface-variant mt-1">La creación de usuarios debe realizarse directamente en el backend por seguridad. Contacta al administrador del sistema.</p>
          </div>
        </div>
        <button className="mt-5 border border-outline text-primary px-6 py-2.5 font-bold uppercase tracking-widest rounded-lg hover:bg-surface-container transition-all flex items-center gap-2" onClick={() => navigate('/usuarios')}>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span> Volver
        </button>
      </div>
    </div>
  )
}