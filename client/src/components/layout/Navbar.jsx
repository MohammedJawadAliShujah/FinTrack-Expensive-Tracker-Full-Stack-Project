import { useLocation } from 'react-router-dom';
import { Bell, Wallet } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';
import { useAuth } from '../../context/AuthContext';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/analytics': 'Analytics',
  '/profile': 'Profile',
  '/settings': 'Settings',
};

/**
 * Top navigation bar with page title, search, and user actions
 */
export default function Navbar() {
  const location = useLocation();
  const { user } = useAuth();
  const title = pageTitles[location.pathname] || 'Dashboard';

  return (
    <header
      className="sticky top-0 z-40 border-b px-4 lg:px-8 py-4"
      style={{
        background: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        backdropFilter: 'blur(20px)',
        backgroundColor: 'color-mix(in oklch, var(--color-surface) 85%, transparent)',
      }}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Mobile Logo */}
        <div className="flex items-center gap-3 lg:hidden">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary), oklch(0.5 0.22 275))',
            }}
          >
            <Wallet className="w-4.5 h-4.5 text-white" />
          </div>
          <h1 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
            FinTrack
          </h1>
        </div>

        {/* Page Title (Desktop) */}
        <div className="hidden lg:block">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
            {title}
          </h1>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋
          </p>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            className="relative p-2.5 rounded-xl transition-all duration-300 cursor-pointer"
            style={{
              background: 'var(--color-surface-secondary)',
              color: 'var(--color-text-secondary)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--color-surface-hover)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--color-surface-secondary)';
            }}
          >
            <Bell className="w-5 h-5" />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{ background: 'var(--color-expense)' }}
            />
          </button>
          <div
            className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-sm font-bold text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary), oklch(0.5 0.22 275))',
            }}
          >
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
