/**
 * Skeleton loading placeholders with shimmer animation
 */
export function SkeletonCard() {
  return (
    <div className="glass-card p-6">
      <div className="skeleton h-4 w-24 mb-3" />
      <div className="skeleton h-8 w-36 mb-2" />
      <div className="skeleton h-3 w-20" />
    </div>
  );
}

export function SkeletonTransaction() {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: 'var(--color-surface-card)' }}>
      <div className="skeleton w-10 h-10 rounded-full" style={{ flexShrink: 0 }} />
      <div className="flex-1">
        <div className="skeleton h-4 w-32 mb-2" />
        <div className="skeleton h-3 w-20" />
      </div>
      <div className="skeleton h-5 w-20" />
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="glass-card p-6">
      <div className="skeleton h-5 w-40 mb-6" />
      <div className="skeleton h-64 w-full rounded-xl" />
    </div>
  );
}

export function SkeletonList({ count = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonTransaction key={i} />
      ))}
    </div>
  );
}
