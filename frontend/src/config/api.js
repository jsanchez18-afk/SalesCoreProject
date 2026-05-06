import axios from 'axios';

/**
 * API Configuration
 * Base URL for all API requests
 */
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Axios instance with default config
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Add a request interceptor for debugging (optional)
 */
apiClient.interceptors.request.use((config) => {
  console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

/**
 * Add a response interceptor for error handling
 */
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status}`, response.data);
    return response;
  },
  (error) => {
    console.error(`❌ API Error: ${error.response?.status}`, error.response?.data);
    return Promise.reject(error);
  }
);

export default apiClient;
