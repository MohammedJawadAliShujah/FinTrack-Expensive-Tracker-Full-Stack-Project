import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAnalytics } from '../hooks/useAnalytics';
import { SkeletonCard, SkeletonList } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Receipt,
} from 'lucide-react';
import { formatCurrency, formatDate, getCategoryInfo } from '../utils/helpers';

/**
 * Dashboard page with summary cards, recent transactions, and quick actions
 */
export default function DashboardPage() {
  const { summary, loading, fetchSummary } = useAnalytics();

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  if (loading && !summary) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <SkeletonList count={5} />
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Balance',
      value: formatCurrency(summary?.balance || 0),
      icon: Wallet,
      iconBg: 'var(--color-primary-light)',
      iconColor: 'var(--color-primary)',
      change: summary?.balance >= 0 ? 'Positive' : 'Negative',
    },
    {
      title: 'Total Income',
      value: formatCurrency(summary?.totalIncome || 0),
      icon: TrendingUp,
      iconBg: 'var(--color-income-light)',
      iconColor: 'var(--color-income)',
      subtitle: `${summary?.incomeCount || 0} transactions`,
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(summary?.totalExpenses || 0),
      icon: TrendingDown,
      iconBg: 'var(--color-expense-light)',
      iconColor: 'var(--color-expense)',
      subtitle: `${summary?.expenseCount || 0} transactions`,
    },
    {
      title: 'Transactions',
      value: summary?.totalTransactions || 0,
      icon: Receipt,
      iconBg: 'var(--color-primary-light)',
      iconColor: 'var(--color-primary)',
      subtitle: 'All time',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <div
            key={card.title}
            className="glass-card p-5 animate-slide-up"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <p
                className="text-sm font-medium"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {card.title}
              </p>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: card.iconBg }}
              >
                <card.icon className="w-5 h-5" style={{ color: card.iconColor }} />
              </div>
            </div>
            <p
              className="text-2xl font-bold mb-1"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {card.value}
            </p>
            {card.subtitle && (
              <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                {card.subtitle}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Quick Actions & Recent Transactions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="glass-card p-6">
          <h3
            className="text-lg font-bold mb-4"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Quick Actions
          </h3>
          <div className="space-y-3">
            <Link
              to="/transactions"
              className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group"
              style={{ background: 'var(--color-income-light)' }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--color-income)' }}
              >
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  Add Income
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  Record new income
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                style={{ color: 'var(--color-text-secondary)' }}
              />
            </Link>
            <Link
              to="/transactions"
              className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group"
              style={{ background: 'var(--color-expense-light)' }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--color-expense)' }}
              >
                <ArrowDownRight className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  Add Expense
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  Record new expense
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                style={{ color: 'var(--color-text-secondary)' }}
              />
            </Link>
            <Link
              to="/analytics"
              className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group"
              style={{ background: 'var(--color-primary-light)' }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--color-primary)' }}
              >
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  View Analytics
                </p>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  See spending insights
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                style={{ color: 'var(--color-text-secondary)' }}
              />
            </Link>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3
              className="text-lg font-bold"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Recent Transactions
            </h3>
            <Link
              to="/transactions"
              className="text-sm font-semibold flex items-center gap-1 transition-colors"
              style={{ color: 'var(--color-primary)' }}
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {!summary?.recentTransactions?.length ? (
            <EmptyState
              title="No transactions yet"
              description="Start tracking your finances by adding your first transaction."
            />
          ) : (
            <div className="space-y-2">
              {summary.recentTransactions.map((transaction) => {
                const cat = getCategoryInfo(transaction.category);
                return (
                  <div
                    key={transaction._id}
                    className="flex items-center gap-3 p-3 rounded-xl transition-colors"
                    style={{ background: 'transparent' }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'var(--color-surface-secondary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                      style={{ background: 'var(--color-surface-secondary)' }}
                    >
                      {cat.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-sm font-semibold truncate"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        {transaction.description}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                        {cat.label} · {formatDate(transaction.date)}
                      </p>
                    </div>
                    <p
                      className="text-sm font-bold"
                      style={{
                        color:
                          transaction.type === 'income'
                            ? 'var(--color-income)'
                            : 'var(--color-expense)',
                      }}
                    >
                      {transaction.type === 'income' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
