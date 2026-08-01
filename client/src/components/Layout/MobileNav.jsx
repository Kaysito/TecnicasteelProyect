import { NavLink } from 'react-router-dom'

const items = [
  { to: '/dashboard', icon: 'dashboard', label: 'Home' },
  { to: '/inventario', icon: 'inventory_2', label: 'Tools' },
  { to: '/prestamos/nuevo', icon: 'handyman', label: 'Loan' },
  { to: '/incidencias', icon: 'report_problem', label: 'Issues' },
  { to: '/perfil', icon: 'person', label: 'Profile' }
]

export default function MobileNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface-container-lowest border-t border-outline-variant flex items-center justify-around z-50">
      {items.map(item => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center ${isActive ? 'text-primary' : 'text-on-surface-variant'}`
          }
        >
          <span className="material-symbols-outlined">{item.icon}</span>
          <span className="text-[10px] font-mono uppercase">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
