/**
 * Utility functions for formatting, constants, and data helpers
 */

/**
 * Format number as currency (USD)
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount || 0);
};

/**
 * Format date string to readable format
 */
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format date for input fields (YYYY-MM-DD)
 */
export const formatDateForInput = (dateString) => {
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
};

/**
 * Category configuration with icons and colors
 */
export const CATEGORIES = {
  food: { label: 'Food', color: '#f97316', emoji: '🍔' },
  transport: { label: 'Transport', color: '#3b82f6', emoji: '🚗' },
  shopping: { label: 'Shopping', color: '#ec4899', emoji: '🛍️' },
  entertainment: { label: 'Entertainment', color: '#8b5cf6', emoji: '🎬' },
  education: { label: 'Education', color: '#06b6d4', emoji: '📚' },
  health: { label: 'Health', color: '#10b981', emoji: '🏥' },
  bills: { label: 'Bills', color: '#f59e0b', emoji: '📄' },
  salary: { label: 'Salary', color: '#22c55e', emoji: '💰' },
  freelance: { label: 'Freelance', color: '#6366f1', emoji: '💻' },
  investment: { label: 'Investment', color: '#14b8a6', emoji: '📈' },
  other: { label: 'Other', color: '#64748b', emoji: '📌' },
};

/**
 * Chart colors for consistent styling
 */
export const CHART_COLORS = [
  '#6366f1', '#f97316', '#ec4899', '#8b5cf6',
  '#06b6d4', '#10b981', '#f59e0b', '#22c55e',
  '#14b8a6', '#64748b', '#ef4444',
];

/**
 * Get category info
 */
export const getCategoryInfo = (category) => {
  return CATEGORIES[category] || CATEGORIES.other;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength = 30) => {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};
