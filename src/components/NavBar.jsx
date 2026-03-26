import { NavLink, Link } from 'react-router-dom'
import { Wheat, LayoutGrid, Bell } from 'lucide-react'
import { ALL_ALERTS, STATUS } from '../data/MockData.js'

export default function NavBar() {
  const totalAlerts = ALL_ALERTS.length
  const hasCritical = ALL_ALERTS.some((a) => a.severity === STATUS.CRITICAL)

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between shadow-xl sticky top-0 z-50">
      <Link
        to="/"
        className="flex items-center gap-2 hover:opacity-80 transition-opacity select-none"
      >
        <Wheat className="w-7 h-7 text-green-400" />
        <span className="text-xl font-bold tracking-tight">
          agri<span className="text-green-400">Q</span>
        </span>
        <span className="hidden sm:block text-xs text-gray-400 ml-1 border-l border-gray-700 pl-3">
          Grain Storage Monitor
        </span>
      </Link>

      <div className="flex items-center gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-gray-700 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`
          }
        >
          <LayoutGrid className="w-4 h-4" />
          <span>Sites</span>
        </NavLink>

        <NavLink
          to="/alerts"
          className={({ isActive }) =>
            `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive
                ? 'bg-gray-700 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            }`
          }
        >
          <Bell className="w-4 h-4" />
          <span>Alerts</span>
          {totalAlerts > 0 && (
            <span
              className={`text-xs font-bold px-1.5 py-0.5 rounded-full text-white ${
                hasCritical ? 'bg-red-500 animate-pulse' : 'bg-amber-500'
              }`}
            >
              {totalAlerts}
            </span>
          )}
        </NavLink>
      </div>
    </nav>
  )
}
