import { useNavigate } from 'react-router-dom'

export default function RegistrarUsuario() {
  const navigate = useNavigate()
  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Registrar Usuario</h2>
      <p className="text-on-surface-variant text-sm">La creación de usuarios debe realizarse directamente en el backend por seguridad.</p>
      <button className="border border-outline text-primary px-lg py-md font-bold uppercase tracking-widest" onClick={() => navigate('/usuarios')}>Volver</button>
    </div>
  )
}
