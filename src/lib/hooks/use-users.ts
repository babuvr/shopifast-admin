import { useQuery } from '@tanstack/react-query';
import { useFetch } from './use-fetch';
import { User } from '@/constants/data';

export type UserResponse = {
  users: User[];
  total_users: number;
};

export type UserFilters = {
  page?: number;
  limit?: number;
  search?: string | null;
  role?: string | null;
};

export function useUsers(filters: UserFilters) {
  const { get } = useFetch();

  return useQuery<UserResponse>({
    queryKey: ['users', filters],
    queryFn: async () => {
      const response = await get<UserResponse>({
        url: '/api/admin/users',
        params: {
          page: filters.page,
          limit: filters.limit,
          q: filters.search,
          role: filters.role
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      return response.data;
    }
  });
}
