import { useCallback } from 'react';

export function useUrl(
  defaultURI: string,
  defaultParams?: Record<string, unknown>
) {
  const buildParams = useCallback((params: Record<string, unknown>) => {
    return Object.entries(params)
      .filter(([_, value]) => value !== undefined && value !== null)
      .map(([key, value]) => {
        const encodedValue =
          typeof value === 'object'
            ? encodeURIComponent(JSON.stringify(value))
            : encodeURIComponent(String(value));
        return `${encodeURIComponent(key)}=${encodedValue}`;
      });
  }, []);

  const createURL = useCallback(
    (options: { url: string; params?: Record<string, unknown> }) => {
      const allParams = [
        ...(options.params ? buildParams(options.params) : []),
        ...(defaultParams ? buildParams(defaultParams) : [])
      ];

      const baseUrl = `${defaultURI}${options.url}`;
      return allParams.length ? `${baseUrl}?${allParams.join('&')}` : baseUrl;
    },
    [defaultParams, buildParams]
  );

  return { createURL };
}
