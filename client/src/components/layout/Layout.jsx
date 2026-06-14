import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MobileNav from './MobileNav';

/**
 * Main application layout with sidebar, navbar, and content area
 * Responsive: sidebar on desktop, bottom nav on mobile
 */
export default function Layout() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--color-surface)' }}>
      {/* Sidebar (Desktop) */}
      <Sidebar />

      {/* Main Content */}
      <div className="lg:ml-64">
        <Navbar />
        <main className="p-4 lg:p-8 pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  );
}
