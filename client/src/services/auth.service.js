import api from './api';

/**
 * Auth Service — handles all authentication-related API calls
 */
const authService = {
  /**
   * Register a new user
   * @param {Object} data - { name, email, password }
   */
  register: async (data) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  /**
   * Login user
   * @param {Object} data - { email, password }
   */
  login: async (data) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  /**
   * Get current user profile
   */
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  /**
   * Update user profile
   * @param {Object} data - { name, email }
   */
  updateProfile: async (data) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  /**
   * Change user password
   * @param {Object} data - { currentPassword, newPassword }
   */
  changePassword: async (data) => {
    const response = await api.put('/auth/change-password', data);
    return response.data;
  },
};

export default authService;
