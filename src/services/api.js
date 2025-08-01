
import axios from 'axios';

const API_BASE_URL = 'https://api.migoangelo.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const errorData = {
        status: error.response.status,
        message: error.response.data?.detail || 'Request failed',
        errors: error.response.data,
      };
      return Promise.reject(errorData);
    } else if (error.request) {
      // No response received
      return Promise.reject({ 
        message: 'No response from server',
        isNetworkError: true
      });
    }
    // Request setup error
    return Promise.reject({ message: error.message });
  }
);

export const authService = {
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} Resolves with response data or rejects with error
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register/', userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Login user and obtain tokens
   * @param {Object} credentials - { email, password }
   * @returns {Promise} Resolves with tokens or rejects with error
   */
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/token/', credentials);
      // Store the access token
      if (response.data.access) {
        localStorage.setItem('authToken', response.data.access);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Refresh access token using refresh token
   * @param {String} refreshToken - Refresh token
   * @returns {Promise} Resolves with new tokens or rejects with error
   */
  refreshToken: async (refreshToken) => {
    try {
      const response = await api.post('/auth/token/refresh/', {
        refresh: refreshToken
      });
      // Store the new access token
      if (response.data.access) {
        localStorage.setItem('authToken', response.data.access);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Verify token validity
   * @param {String} token - Access token to verify
   * @returns {Promise} Resolves if token is valid or rejects with error
   */
  verifyToken: async (token) => {
    try {
      const response = await api.post('/auth/token/verify/', {
        token
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get current authenticated user data
   * @returns {Promise} Resolves with user data or rejects with error
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/user/');
      return response.data;
    } catch (error) {
      // Clear token if unauthorized
      if (error.status === 401) {
        localStorage.removeItem('authToken');
      }
      throw error;
    }
  },

  /**
   * Logout the current user
   * @param {String} refreshToken - Refresh token to blacklist
   * @returns {Promise} Resolves on success or rejects with error
   */
  logout: async (refreshToken) => {
    try {
      await api.post('/auth/logout/', { refresh: refreshToken });
      localStorage.removeItem('authToken');
      return true;
    } catch (error) {
      // Still remove token even if logout API fails
      localStorage.removeItem('authToken');
      throw error;
    }
  }
};

export default authService;