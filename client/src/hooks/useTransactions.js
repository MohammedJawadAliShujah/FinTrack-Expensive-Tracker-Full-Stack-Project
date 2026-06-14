import { useState, useCallback } from 'react';
import transactionService from '../services/transaction.service';

/**
 * Custom hook for transaction CRUD operations
 * Manages loading, error states, and pagination
 */
export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionService.getAll(params);
      setTransactions(response.data);
      setPagination(response.pagination);
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch transactions');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTransaction = useCallback(async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionService.create(data);
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTransaction = useCallback(async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionService.update(id, data);
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteTransaction = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await transactionService.delete(id);
      return response;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    transactions,
    pagination,
    loading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  };
}
