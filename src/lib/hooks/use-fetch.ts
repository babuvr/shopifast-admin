import { useCallback } from 'react';
import { useUrl } from './use-url';
import { useAuthenticatedFetch } from './use-authenticated-fetch';
import { RequestOptions } from '@/types';
import { API_CONFIG } from '../api/api-config';

export function useFetch() {
  const { createURL } = useUrl(API_CONFIG.baseUrl);
  const authenticatedFetch = useAuthenticatedFetch();

  const get = useCallback(
    <T>(options: RequestOptions) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, { method: 'GET' });
    },
    [createURL, authenticatedFetch]
  );

  const post = useCallback(
    <T, D>(options: RequestOptions<D>) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, {
        method: 'POST',
        body: JSON.stringify(options.data)
      });
    },
    [createURL, authenticatedFetch]
  );

  const put = useCallback(
    <T, D>(options: RequestOptions<D>) => {
      const uri = createURL(options);
      return authenticatedFetch<T>(uri, {
        method: 'PUT',
        body: JSON.stringify(options.data)
      });
    },
    [createURL, authenticatedFetch]
  );

  const del = useCallback(
    <T>(options: RequestOptions) => {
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
