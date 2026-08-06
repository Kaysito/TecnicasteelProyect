import { Link } from 'react-router-dom'

export default function GestionUsuarios() {
  return (
    <div className="space-y-lg">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Gestión de Usuarios</h2>
        <Link to="/usuarios/nuevo" className="flex items-center gap-1.5 bg-primary text-on-primary px-md py-2.5 font-mono text-xs uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all active:scale-95">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span> Nuevo
        </Link>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 rounded-xl animate-fade-in-up">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-4xl text-primary" aria-hidden="true">admin_panel_settings</span>
          <div>
            <p className="font-semibold">Seguridad reforzada</p>
            <p className="text-sm text-on-surface-variant mt-1">Los usuarios del sistema se gestionan directamente desde el backend por seguridad. Contacta al administrador para crear, editar o eliminar cuentas.</p>
          </div>
        </div>
      </div>
    </div>
  )
}