export default function Ayuda() {
  return (
    <div className="max-w-3xl mx-auto space-y-lg">
      <h2 className="text-3xl font-semibold text-primary tracking-tight">Ayuda y Soporte</h2>
      <div className="bg-surface-container-lowest border border-outline-variant p-lg space-y-md">
        <section>
          <h3 className="text-lg font-bold text-primary">¿Cómo registrar un préstamo?</h3>
          <p className="text-sm text-on-surface-variant">1. Ve a Préstamos en el menú lateral. 2. Escanea el código QR de la herramienta o selecciónala manualmente. 3. Selecciona el empleado responsable. 4. Confirma la fecha de devolución esperada. 5. El sistema actualizará el inventario automáticamente.</p>
        </section>
        <section>
          <h3 className="text-lg font-bold text-primary">¿Cómo registrar una devolución?</h3>
          <p className="text-sm text-on-surface-variant">1. Ve a Devoluciones. 2. Selecciona el préstamo activo de la herramienta. 3. Confirma la devolución. El sistema actualizará la disponibilidad.</p>
        </section>
        <section>
          <h3 className="text-lg font-bold text-primary">Soporte técnico</h3>
          <p className="text-sm text-on-surface-variant">Contacta al administrador del sistema para reportar problemas o solicitar nuevos usuarios.</p>
        </section>
      </div>
    </div>
  )
}
