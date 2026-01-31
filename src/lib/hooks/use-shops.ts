import { useQuery } from '@tanstack/react-query';
import { useFetch } from './use-fetch';
import { Shop } from '@/constants/data';

export type ShopResponse = {
  shops: Shop[];
  total_shops: number;
};

export type ShopFilters = {
  page?: number;
  limit?: number;
  search?: string | null;
};

export function useShops(filters: ShopFilters) {
  const { get } = useFetch();

  return useQuery<ShopResponse>({
    queryKey: ['shops', filters],
    queryFn: async () => {
      const response = await get<ShopResponse>({
        url: '/api/admin/shops',
        params: {
          page: filters.page,
          limit: filters.limit,
          q: filters.search
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      return response.data;
    }
  });
}
