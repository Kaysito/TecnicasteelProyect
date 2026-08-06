export default function Configuracion() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Configuración del Sistema</h2>
      <div className="bg-surface-container-lowest border border-outline-variant p-4 md:p-6 rounded-xl space-y-4 animate-fade-in-up">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-4xl text-primary" aria-hidden="true">settings</span>
          <div>
            <p className="font-semibold">Próximamente</p>
            <p className="text-sm text-on-surface-variant">La configuración del sistema estará disponible para administradores próximamente.</p>
          </div>
        </div>
        <div className="border-t border-outline-variant pt-4 flex flex-wrap gap-sm">
          <span className="font-mono text-xs uppercase bg-surface-container px-sm py-xs rounded">Préstamos</span>
          <span className="font-mono text-xs uppercase bg-surface-container px-sm py-xs rounded">Notificaciones</span>
          <span className="font-mono text-xs uppercase bg-surface-container px-sm py-xs rounded">Empresa</span>
        </div>
      </div>
    </div>
  )
}