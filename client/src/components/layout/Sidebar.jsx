import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowLeftRight,
  BarChart3,
  User,
  Settings,
  LogOut,
  Wallet,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/profile', label: 'Profile', icon: User },
  { path: '/settings', label: 'Settings', icon: Settings },
];

/**
 * Sidebar navigation component
 * Responsive: hidden on mobile (replaced by MobileNav)
 */
export default function Sidebar() {
  const { logout, user } = useAuth();

  return (
    <aside
      className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-0 border-r p-5"
      style={{
        background: 'var(--color-surface-card)',
        borderColor: 'var(--color-border)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-8 px-2">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, var(--color-primary), oklch(0.5 0.22 275))',
          }}
        >
          <Wallet className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
            FinTrack
          </h1>
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Expense Tracker
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* User Info & Logout */}
      <div
        className="border-t pt-4 mt-4"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="flex items-center gap-3 px-2 mb-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary), oklch(0.5 0.22 275))',
            }}
          >
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-semibold truncate"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {user?.name || 'User'}
            </p>
            <p
              className="text-xs truncate"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {user?.email || ''}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          className="sidebar-link w-full hover:!text-[var(--color-expense)] cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
