import { useState, useEffect } from 'react';
import { useAnalytics } from '../hooks/useAnalytics';
import { SkeletonChart, SkeletonCard } from '../components/common/Skeleton';
import EmptyState from '../components/common/EmptyState';
import {
  PieChart as PieChartIcon,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { formatCurrency, CHART_COLORS, getCategoryInfo } from '../utils/helpers';

/**
 * Custom tooltip for Recharts
 */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="glass-card p-3 !rounded-lg text-sm"
      style={{ minWidth: '140px' }}
    >
      {label && (
        <p className="font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
          {label}
        </p>
      )}
      {payload.map((entry, i) => (
        <p key={i} className="text-xs" style={{ color: entry.color }}>
          {entry.name}: {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
};

/**
 * Analytics page with pie, bar, and line charts
 */
export default function AnalyticsPage() {
  const { summary, categories, monthly, loading, error, fetchSummary, fetchCategories, fetchMonthly } = useAnalytics();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // Run all fetches in parallel; errors are captured in hook's error state
    Promise.allSettled([
      fetchSummary(),
      fetchCategories('expense'),
      fetchMonthly(selectedYear),
    ]);
  }, [fetchSummary, fetchCategories, fetchMonthly, selectedYear]);

  if (loading && !summary) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <SkeletonChart />
          <SkeletonChart />
        </div>
        <SkeletonChart />
      </div>
    );
  }

  if (error && !summary) {
    return (
      <EmptyState
        title="Failed to load analytics"
        description={error}
      />
    );
  }

  // Prepare pie chart data
  const pieData = categories?.categories?.map((cat) => ({
    name: getCategoryInfo(cat.category).label,
    value: cat.total,
    emoji: getCategoryInfo(cat.category).emoji,
  })) || [];

  // Prepare monthly data for bar/line charts
  const monthlyData = monthly?.monthlyData || [];

  // Summary insight cards
  const insights = [
    {
      title: 'Total Income',
      value: formatCurrency(summary?.totalIncome || 0),
      icon: TrendingUp,
      color: 'var(--color-income)',
      bg: 'var(--color-income-light)',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(summary?.totalExpenses || 0),
      icon: TrendingDown,
      color: 'var(--color-expense)',
      bg: 'var(--color-expense-light)',
    },
    {
      title: 'Net Savings',
      value: formatCurrency(summary?.balance || 0),
      icon: DollarSign,
      color: 'var(--color-primary)',
      bg: 'var(--color-primary-light)',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Mobile Title */}
      <h2
        className="text-xl font-bold lg:hidden"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Analytics
      </h2>

      {/* Insight Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {insights.map((item, i) => (
          <div
            key={item.title}
            className="glass-card p-5 animate-slide-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: item.bg }}
              >
                <item.icon className="w-5 h-5" style={{ color: item.color }} />
              </div>
              <div>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  {item.title}
                </p>
                <p className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
                  {item.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pie Chart — Category Breakdown */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <PieChartIcon className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
            <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
              Expense by Category
            </h3>
          </div>
          {pieData.length === 0 ? (
            <EmptyState title="No expense data" description="Add some expenses to see the breakdown." />
          ) : (
            <div>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Legend */}
              <div className="flex flex-wrap gap-3 mt-4 justify-center">
                {pieData.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-1.5 text-xs">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                    />
                    <span style={{ color: 'var(--color-text-secondary)' }}>
                      {item.emoji} {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bar Chart — Monthly Spending */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
              <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
                Monthly Overview
              </h3>
            </div>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="input-field !w-auto !py-1.5 !px-3 text-sm cursor-pointer"
            >
              {[0, 1, 2].map((offset) => {
                const y = new Date().getFullYear() - offset;
                return (
                  <option key={y} value={y}>
                    {y}
                  </option>
                );
              })}
            </select>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="var(--color-income)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" name="Expenses" fill="var(--color-expense)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded" style={{ background: 'var(--color-income)' }} />
              <span style={{ color: 'var(--color-text-secondary)' }}>Income</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded" style={{ background: 'var(--color-expense)' }} />
              <span style={{ color: 'var(--color-text-secondary)' }}>Expenses</span>
            </div>
          </div>
        </div>
      </div>

      {/* Line Chart — Trend */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
          <h3 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
            Income vs Expenses Trend
          </h3>
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-income)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-income)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-expense)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--color-expense)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--color-border)"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="income"
              name="Income"
              stroke="var(--color-income)"
              fill="url(#incomeGradient)"
              strokeWidth={2.5}
              dot={{ fill: 'var(--color-income)', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="Expenses"
              stroke="var(--color-expense)"
              fill="url(#expenseGradient)"
              strokeWidth={2.5}
              dot={{ fill: 'var(--color-expense)', strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full" style={{ background: 'var(--color-income)' }} />
            <span style={{ color: 'var(--color-text-secondary)' }}>Income</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-3 h-3 rounded-full" style={{ background: 'var(--color-expense)' }} />
            <span style={{ color: 'var(--color-text-secondary)' }}>Expenses</span>
          </div>
        </div>
      </div>
    </div>
  );
}
