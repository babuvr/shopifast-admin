// lib/hooks/useAuthenticatedFetch.ts
import { ApiResponse } from '@/types';
import { useAuth } from '@clerk/nextjs';
import { useState, useCallback } from 'react';

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthError';
  }
}

export function useAuthenticatedFetch() {
  const { getToken } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const authenticatedFetch = useCallback(
    async <T>(
      uri: string,
      options: RequestInit = {}
    ): Promise<ApiResponse<T>> => {
      try {
        const token = await getToken();
        if (!token) {
          throw new AuthError('No authentication token available');
        }

        const response = await fetch(uri, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            ...options.headers
          }
        });

        const data = await response.json();

        if (!response.ok) {
          // Handle 401 errors specially
          if (response.status === 401 && !isRefreshing) {
            setIsRefreshing(true);
            // Here you could implement token refresh logic
            // After refresh, retry the original request
          }

          return {
            data: null,
            error: {
              message: data.message || 'An error occurred',
              code: data.code || 'UNKNOWN_ERROR',
              status: response.status
            }
          };
        }

        return { data, error: null };
      } catch (error) {
        if (error instanceof AuthError) {
          throw error; // Re-throw authentication errors
        }

        return {
          data: null,
          error: {
            message:
              error instanceof Error
                ? error.message
                : 'An unknown error occurred',
            code: 'FETCH_ERROR',
            status: 500
          }
        };
      }
    },
    [getToken, isRefreshing]
  );

  return authenticatedFetch;
}
