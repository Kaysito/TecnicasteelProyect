import { useState } from 'react'

const SECCIONES = [
  {
    titulo: '¿Cómo registrar un préstamo?',
    pasos: [
      'Ve a Préstamos en el menú lateral.',
      'Escanea el código QR de la herramienta o selecciónala manualmente.',
      'Selecciona el empleado responsable.',
      'Confirma la fecha de devolución esperada.',
      'El sistema actualizará el inventario automáticamente.'
    ]
  },
  {
    titulo: '¿Cómo registrar una devolución?',
    pasos: [
      'Ve a Devoluciones.',
      'Selecciona el préstamo activo de la herramienta.',
      'Confirma la devolución. El sistema actualizará la disponibilidad.'
    ]
  },
  {
    titulo: '¿Cómo generar un código QR?',
    pasos: [
      'Ve a Códigos QR en el menú lateral.',
      'Selecciona la herramienta de la lista.',
      'Genera el código y descárgalo para imprimirlo.'
    ]
  },
  {
    titulo: 'Soporte técnico',
    pasos: [
      'Contacta al administrador del sistema para reportar problemas o solicitar nuevos usuarios.'
    ]
  }
]

export default function Ayuda() {
  const [abierta, setAbierta] = useState(0)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-semibold text-primary tracking-tight">Ayuda y Soporte</h2>
        <p className="text-on-surface-variant text-sm">Guías rápidas para las tareas más comunes</p>
      </div>

      <div className="space-y-3">
        {SECCIONES.map((s, i) => {
          const esAbierta = abierta === i
          return (
            <div key={s.titulo} className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
              <button
                className="w-full flex items-center justify-between gap-md p-md text-left hover:bg-surface-container-low transition-colors"
                aria-expanded={esAbierta}
                aria-controls={`ayuda-panel-${i}`}
                onClick={() => setAbierta(esAbierta ? -1 : i)}
              >
                <h3 className="text-lg font-bold text-primary flex items-center gap-sm">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">help</span>
                  {s.titulo}
                </h3>
                <span className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${esAbierta ? 'rotate-180' : ''}`} aria-hidden="true">expand_more</span>
              </button>
              <div id={`ayuda-panel-${i}`} hidden={!esAbierta} className="px-md pb-md">
                <ol className="list-decimal ml-md space-y-1 text-sm text-on-surface-variant">
                  {s.pasos.map((p, j) => <li key={j}>{p}</li>)}
                </ol>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}