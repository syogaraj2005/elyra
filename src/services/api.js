import axios from 'axios';

/**
 * Frontend-only Axios client configured for external/public API integration.
 * Replace baseURL via VITE_API_BASE_URL when connecting to an external API.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error?.response?.data?.message ||
      error.message ||
      'An unexpected network error occurred.';
    return Promise.reject(new Error(message));
  }
);

export const studioApi = {
  /**
   * Example GET helper using Axios.
   */
  getFeaturedCollections: async () => {
    return api.get('/posts?_limit=3');
  },

  /**
   * Example POST helper for contact form submissions.
   * @param {{ name: string, email: string, service: string, message: string }} payload
   */
  submitInquiry: async (payload) => {
    return api.post('/posts', payload);
  },
};

export default api;
