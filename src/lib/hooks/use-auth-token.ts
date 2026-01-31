// lib/hooks/useAuthToken.ts
import { useAuth } from '@clerk/nextjs';
import { useCallback } from 'react';

export const useAuthToken = () => {
  const { getToken } = useAuth();

  const getAuthToken = useCallback(async () => {
    const token = await getToken();
    if (!token) {
      throw new Error('Authentication token not available');
    }
    return token;
  }, [getToken]);

  return { getAuthToken };
};
