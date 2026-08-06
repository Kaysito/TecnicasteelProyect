const PREDEFINIDOS = {
  disponible: { label: 'Disponible', dot: 'bg-green-500', pill: 'bg-green-50 text-green-700 ring-green-600/30' },
  prestada: { label: 'Prestada', dot: 'bg-yellow-500', pill: 'bg-yellow-50 text-yellow-700 ring-yellow-600/30' },
  mantenimiento: { label: 'Mantenimiento', dot: 'bg-orange-500', pill: 'bg-orange-50 text-orange-700 ring-orange-600/30' },
  devuelto: { label: 'Devuelto', dot: 'bg-green-500', pill: 'bg-green-50 text-green-700 ring-green-600/30' },
  activo: { label: 'Activo', dot: 'bg-green-500', pill: 'bg-green-50 text-green-700 ring-green-600/30' },
  vencido: { label: 'Vencido', dot: 'bg-error', pill: 'bg-red-50 text-red-700 ring-red-600/30' },
  pendiente: { label: 'Pendiente', dot: 'bg-yellow-500', pill: 'bg-yellow-50 text-yellow-700 ring-yellow-600/30' },
  completado: { label: 'Completado', dot: 'bg-green-500', pill: 'bg-green-50 text-green-700 ring-green-600/30' },
  cancelado: { label: 'Cancelado', dot: 'bg-gray-400', pill: 'bg-gray-100 text-gray-600 ring-gray-400/40' }
}

const EXTRA = {
  true: { label: 'Activo', dot: 'bg-green-500', pill: 'bg-green-50 text-green-700 ring-green-600/30' },
  false: { label: 'Inactivo', dot: 'bg-gray-400', pill: 'bg-gray-100 text-gray-600 ring-gray-400/40' }
}

export default function StatusBadge({ estado, activo }) {
  let cfg
  if (activo !== undefined) cfg = activo ? EXTRA.true : EXTRA.false
  else cfg = PREDEFINIDOS[(estado || '').toLowerCase()] || { label: estado || '-', dot: 'bg-gray-400', pill: 'bg-gray-100 text-gray-600 ring-gray-400/40' }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ring-1 ring-inset ${cfg.pill}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  )
}