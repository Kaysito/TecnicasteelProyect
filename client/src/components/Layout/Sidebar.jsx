import { Link, NavLink, useNavigate } from 'react-router-dom';

const menuItems = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/herramientas', label: 'Herramientas', icon: '🔧' },
  { to: '/prestamos', label: 'Préstamos', icon: '📋' },
  { to: '/prestamos/nuevo', label: 'Registrar préstamo', icon: '➕' },
  { to: '/empleados', label: 'Empleados', icon: '👷' },
  { to: '/alertas', label: 'Alertas', icon: '🔔' },
];

export default function Sidebar({ onLogout }) {
  const navigate = useNavigate();
  const rol = localStorage.getItem('rol');

  const filteredItems = menuItems.filter((item) => {
    if (item.to === '/empleados' && rol !== 'administrador') return false;
    return true;
  });

  const handleLogout = () => {
    localStorage.clear();
    onLogout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-full">
      <div className="p-5 border-b border-slate-800">
        <h1 className="text-xl font-bold text-amber-400">Tecnicasteel</h1>
        <p className="text-xs text-slate-400">Control de herramientas</p>
      </div>
      <nav className="flex-1 py-4">
        {filteredItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
                isActive ? 'bg-amber-500 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-5 border-t border-slate-800">
        <button onClick={handleLogout} className="text-sm text-red-400 hover:text-red-300">
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
