import { Inbox } from 'lucide-react';

/**
 * Empty state component with icon and action button
 */
export default function EmptyState({
  title = 'No data found',
  description = 'Get started by adding your first item.',
  icon: Icon = Inbox,
  action,
  actionLabel,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: 'var(--color-primary-light)' }}
      >
        <Icon className="w-8 h-8" style={{ color: 'var(--color-primary)' }} />
      </div>
      <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
        {title}
      </h3>
      <p className="text-sm max-w-sm mb-5" style={{ color: 'var(--color-text-secondary)' }}>
        {description}
      </p>
      {action && (
        <button onClick={action} className="btn-primary">
          {actionLabel || 'Get Started'}
        </button>
      )}
    </div>
  );
}
