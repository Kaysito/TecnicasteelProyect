const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Topbar({ usuario }) {
  const inicial = usuario?.nombre ? usuario.nombre.charAt(0).toUpperCase() : 'U';

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      <div className="text-lg font-semibold text-slate-800">
        {usuario?.rol === 'administrador' ? 'Panel de administración' : 'Panel de encargado'}
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">
            {inicial}
          </div>
          <div>
            <p className="text-sm font-medium">{usuario?.nombre || 'Usuario'}</p>
            <p className="text-xs text-slate-500">{usuario?.rol}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
