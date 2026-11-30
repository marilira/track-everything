import { NavLink } from 'react-router-dom'
import { House, ChartNoAxesColumn, Heart } from 'lucide-react'

const navigationItems = [
  {
    label: 'Início',
    path: '/',
    icon: House,
  },
  {
    label: 'Estatísticas',
    path: '/estatisticas',
    icon: ChartNoAxesColumn,
  },
  {
    label: 'Apoiar',
    path: '/apoiar',
    icon: Heart,
  },
]

export default function BottomNavigation() {
  return (
    <nav className="bottom-navigation">
      {navigationItems.map(({ label, path, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          className={({ isActive }) =>
            `navigation-item ${isActive ? 'active' : ''}`
          }
        >
          <Icon size={22} strokeWidth={2} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
