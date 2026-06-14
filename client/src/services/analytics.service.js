import api from './api';

/**
 * Analytics Service — handles all analytics-related API calls
 */
const analyticsService = {
  /**
   * Get financial summary (total income, expenses, balance)
   */
  getSummary: async () => {
    const response = await api.get('/analytics/summary');
    return response.data;
  },

  /**
   * Get category-wise breakdown
   * @param {string} type - 'expense' or 'income'
   */
  getCategories: async (type = 'expense') => {
    const response = await api.get('/analytics/categories', {
      params: { type },
    });
    return response.data;
  },

  /**
   * Get monthly income vs expenses data
   * @param {number} year - Year to get data for
   */
  getMonthly: async (year) => {
    const response = await api.get('/analytics/monthly', {
      params: { year },
    });
    return response.data;
  },
};

export default analyticsService;
