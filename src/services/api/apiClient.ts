/**
 * API Client
 * Axios instance with request/response interceptors for authentication and error handling
 */

import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { tokenStorage } from '../auth/tokenStorage';
import { ApiErrorResponse } from '../../types/api/generic';
import {
  convertToMockEndpoint,
  isMockOnlyEndpoint,
} from './mockEndpointMapper';

/**
 * Mock mode is enabled by default (matches current behavior).
 * Set VITE_USE_MOCK=false or VITE_USE_MOCK_DATA=false to use real API endpoints.
 * Mock-only endpoints (notifications, session activity, timeline activity) always use mock data.
 */
const isMockMode = (): boolean => {
  const useMock =
    import.meta.env.VITE_USE_MOCK ?? import.meta.env.VITE_USE_MOCK_DATA;
  return useMock !== 'false';
};

/**
 * Client-side navigate reference, set by a component mounted inside the
 * react-router tree (e.g. AppLayout). Used by the API client so a 401
 * performs a client-side navigation instead of a hard window.location
 * redirect, preserving the `from` location so users return after login.
 */
let routerNavigate:
  | ((to: string, options?: { replace?: boolean; state?: unknown }) => void)
  | null = null;

/**
 * Register the react-router navigate function with the API client.
 */
export const setRouterNavigate = (
  navigate: (
    to: string,
    options?: { replace?: boolean; state?: unknown }
  ) => void
): void => {
  routerNavigate = navigate;
};

const navigateToSignin = (): void => {
  const from = window.location.pathname;
  if (routerNavigate) {
    routerNavigate('/auth/signin', { replace: true, state: { from } });
  } else {
    window.location.href = '/auth/signin';
  }
};

/**
 * Create axios instance with default configuration
 */
const apiClient: AxiosInstance = axios.create({
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * - Routes requests to mock JSON files when mock mode is on
 * - Falls back to real API base URL when mock mode is off
 * - Mock-only endpoints always use mock data regardless of mode
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Get the request URL
    const requestUrl = config.url || '';

    // Check if this is a mock-only endpoint (always use mock)
    const forceMock = isMockOnlyEndpoint(requestUrl);

    const useMock = isMockMode() || forceMock;

    if (useMock) {
      // Convert to mock endpoint
      const mockEndpoint = convertToMockEndpoint(requestUrl);

      // Update config to use mock endpoint
      config.url = mockEndpoint || requestUrl;
      config.baseURL = ''; // Clear base URL for mock files (served from public/)

      // Don't send auth token for mock requests
      if (config.headers) {
        delete config.headers.Authorization;
      }

      return config;
    }

    // Real API mode: use configured base URL and include auth token
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    if (apiBaseUrl) {
      config.baseURL = apiBaseUrl;
    }
    const token = tokenStorage.getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * Handles responses and errors globally
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // Handle 401 Unauthorized - Token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = tokenStorage.getRefreshToken();

        if (!refreshToken) {
          // No refresh token, logout user
          tokenStorage.clearAuth();
          navigateToSignin();
          return Promise.reject(error);
        }

        // Try to refresh token
        const response = await axios.post(`/api/v1/auth/refresh-token`, {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data;

        // Store new tokens
        tokenStorage.setTokens(accessToken, newRefreshToken);

        // Retry original request with new token
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        }

        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed, logout user
        console.error('[Token Refresh Failed]', refreshError);
        tokenStorage.clearAuth();
        window.location.href = '/auth/signin';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Helper function to handle API errors consistently
 */
export const handleApiError = (error: unknown): ApiErrorResponse => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;

    return {
      success: false,
      message:
        axiosError.response?.data?.message ||
        axiosError.message ||
        'An unexpected error occurred',
      errors: axiosError.response?.data?.errors,
      statusCode: axiosError.response?.status,
    };
  }

  return {
    success: false,
    message: 'An unexpected error occurred',
    statusCode: 500,
  };
};

/**
 * Type-safe API request wrapper
 */
export const apiRequest = {
  get: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.get<T>(url, config).then((response) => response.data);
  },

  post: <T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    return apiClient
      .post<T>(url, data, config)
      .then((response) => response.data);
  },

  put: <T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    return apiClient
      .put<T>(url, data, config)
      .then((response) => response.data);
  },

  patch: <T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    return apiClient
      .patch<T>(url, data, config)
      .then((response) => response.data);
  },

  delete: <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
    return apiClient.delete<T>(url, config).then((response) => response.data);
  },
};

export default apiClient;
