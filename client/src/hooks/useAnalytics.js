import { useState, useCallback, useRef } from 'react';
import analyticsService from '../services/analytics.service';

/**
 * Custom hook for analytics data fetching
 * Manages summary, category, and monthly data with loading states
 */
export function useAnalytics() {
  const [summary, setSummary] = useState(null);
  const [categories, setCategories] = useState(null);
  const [monthly, setMonthly] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // Track in-flight requests to avoid premature loading=false
  const inFlight = useRef(0);

  const fetchSummary = useCallback(async () => {
    inFlight.current += 1;
    setLoading(true);
    setError(null);
    try {
      const response = await analyticsService.getSummary();
      setSummary(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch summary');
      throw err;
    } finally {
      inFlight.current -= 1;
      if (inFlight.current === 0) setLoading(false);
    }
  }, []);

  const fetchCategories = useCallback(async (type = 'expense') => {
    inFlight.current += 1;
    setLoading(true);
    setError(null);
    try {
      const response = await analyticsService.getCategories(type);
      setCategories(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch categories');
      throw err;
    } finally {
      inFlight.current -= 1;
      if (inFlight.current === 0) setLoading(false);
    }
  }, []);

  const fetchMonthly = useCallback(async (year) => {
    inFlight.current += 1;
    setLoading(true);
    setError(null);
    try {
      const response = await analyticsService.getMonthly(year);
      setMonthly(response.data);
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch monthly data');
      throw err;
    } finally {
      inFlight.current -= 1;
      if (inFlight.current === 0) setLoading(false);
    }
  }, []);

  return {
    summary,
    categories,
    monthly,
    loading,
    error,
    fetchSummary,
    fetchCategories,
    fetchMonthly,
  };
}
