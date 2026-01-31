import { createSerializer, parseAsInteger, parseAsString } from 'nuqs';
import { createSearchParamsCache } from 'nuqs/parsers';

export const searchParams = {
  page: parseAsInteger.withDefault(1),
  limit: parseAsInteger.withDefault(10),
  q: parseAsString,
  role: parseAsString
};

export const searchParamsCache = createSearchParamsCache(searchParams);
export const serialize = createSerializer(searchParams);
