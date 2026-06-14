import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Wallet,
  BarChart3,
  Shield,
  Zap,
  PieChart,
  Globe,
  ChevronRight,
} from 'lucide-react';

const features = [
  {
    icon: Wallet,
    title: 'Track Every Penny',
    description:
      'Log income and expenses with categories, dates, and descriptions.',
  },
  {
    icon: PieChart,
    title: 'Visual Analytics',
    description:
      'Understand your spending with interactive pie, bar, and line charts.',
  },
  {
    icon: Shield,
    title: 'Bank-Level Security',
    description:
      'JWT authentication and bcrypt encryption keep your data safe.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Built with modern tech for instant loading and smooth interactions.',
  },
  {
    icon: BarChart3,
    title: 'Financial Insights',
    description:
      'Get actionable insights on your income vs expenses trends.',
  },
  {
    icon: Globe,
    title: 'Access Anywhere',
    description:
      'Fully responsive design works flawlessly on any device.',
  },
];

/**
 * Landing page — public hero section with features and CTA
 */
export default function LandingPage() {
  return (
    <div
      className="min-h-screen"
      style={{ background: 'var(--color-surface)' }}
    >
      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b px-6 py-4"
        style={{
          borderColor: 'var(--color-border)',
          backdropFilter: 'blur(20px)',
          backgroundColor: 'color-mix(in oklch, var(--color-surface) 80%, transparent)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(135deg, var(--color-primary), oklch(0.5 0.22 275))',
              }}
            >
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-xl font-bold"
              style={{ color: 'var(--color-text-primary)' }}
            >
              FinTrack
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="btn-ghost text-sm"
            >
              Sign In
            </Link>
            <Link to="/register" className="btn-primary text-sm">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 animate-fade-in"
            style={{
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
            }}
          >
            <Zap className="w-3.5 h-3.5" />
            Smart Financial Tracking
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-slide-up"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Take Control of{' '}
            <span className="gradient-text">Your Finances</span>
          </h1>

          <p
            className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 animate-slide-up"
            style={{
              color: 'var(--color-text-secondary)',
              animationDelay: '100ms',
            }}
          >
            Track income, manage expenses, and visualize your spending patterns
            with beautiful interactive charts. Your personal finance companion.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
            style={{ animationDelay: '200ms' }}
          >
            <Link
              to="/register"
              className="btn-primary text-base !px-8 !py-3.5 flex items-center gap-2"
            >
              Start Free Today
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="btn-secondary text-base !px-8 !py-3.5 flex items-center gap-2"
            >
              Sign In
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-16 animate-slide-up"
            style={{ animationDelay: '300ms' }}
          >
            {[
              { value: '10K+', label: 'Users' },
              { value: '$2M+', label: 'Tracked' },
              { value: '99.9%', label: 'Uptime' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p
                  className="text-2xl sm:text-3xl font-bold gradient-text"
                >
                  {stat.value}
                </p>
                <p
                  className="text-sm mt-1"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6" style={{ background: 'var(--color-surface-secondary)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2
              className="text-3xl sm:text-4xl font-bold mb-4"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Everything You Need
            </h2>
            <p
              className="text-lg max-w-xl mx-auto"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Powerful features to help you manage your money smarter
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-card p-6 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'var(--color-primary-light)' }}
                >
                  <feature.icon
                    className="w-6 h-6"
                    style={{ color: 'var(--color-primary)' }}
                  />
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Ready to Master Your Money?
          </h2>
          <p
            className="text-lg mb-8"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Join thousands of users who trust FinTrack to manage their finances.
          </p>
          <Link
            to="/register"
            className="btn-primary text-base !px-10 !py-4 inline-flex items-center gap-2"
          >
            Create Free Account
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t py-8 px-6"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
            <span className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              FinTrack
            </span>
          </div>
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            © {new Date().getFullYear()} FinTrack. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
