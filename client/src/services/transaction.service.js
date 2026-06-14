import api from './api';

/**
 * Transaction Service — handles all transaction-related API calls
 */
const transactionService = {
  /**
   * Get transactions with optional filters
   * @param {Object} params - { search, category, type, startDate, endDate, sort, page, limit }
   */
  getAll: async (params = {}) => {
    const response = await api.get('/transactions', { params });
    return response.data;
  },

  /**
   * Create a new transaction
   * @param {Object} data - { type, amount, category, description, date }
   */
  create: async (data) => {
    const response = await api.post('/transactions', data);
    return response.data;
  },

  /**
   * Update a transaction
   * @param {string} id - Transaction ID
   * @param {Object} data - Fields to update
   */
  update: async (id, data) => {
    const response = await api.put(`/transactions/${id}`, data);
    return response.data;
  },

  /**
   * Delete a transaction
   * @param {string} id - Transaction ID
   */
  delete: async (id) => {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  },
};

export default transactionService;
