import { useCallback } from 'react';
import { useUrl } from '../hooks/use-url';
import { useAuthenticatedFetch } from '../hooks/use-authenticated-fetch';
import { API_CONFIG } from './api-config';
import { ApiClientOptions } from '@/types';

export function useApiClient() {
  const { createURL } = useUrl(API_CONFIG.baseUrl);
  const authenticatedFetch = useAuthenticatedFetch();

  const get = useCallback(
    <T>(options: ApiClientOptions) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, { method: 'GET' });
    },
    [createURL, authenticatedFetch]
  );

  const post = useCallback(
    <T, D>(options: ApiClientOptions<D>) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, {
        method: 'POST',
        body: JSON.stringify(options.data)
      });
    },
    [createURL, authenticatedFetch]
  );

  const put = useCallback(
    <T, D>(options: ApiClientOptions<D>) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, {
        method: 'PUT',
        body: JSON.stringify(options.data)
      });
    },
    [createURL, authenticatedFetch]
  );

  const del = useCallback(
    <T>(options: ApiClientOptions) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, { method: 'DELETE' });
    },
    [createURL, authenticatedFetch]
  );

  return {
    get,
    post,
    put,
    delete: del
  };
}
