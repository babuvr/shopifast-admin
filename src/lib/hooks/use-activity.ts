import { useQuery } from '@tanstack/react-query';
import { useFetch } from './use-fetch';
import { Activity } from '@/constants/data';

export type ActivityResponse = {
  activities: Activity[];
  total_activities: number;
};

export type ActivityFilters = {
  page?: number;
  limit?: number;
  search?: string | null;
  start_date?: string;
  end_date?: string;
};

export function useActivity(filters: ActivityFilters) {
  const { get } = useFetch();

  return useQuery<ActivityResponse>({
    queryKey: ['activities', filters],
    queryFn: async () => {
      const response = await get<ActivityResponse>({
        url: '/api/admin/activities',
        params: {
          page: filters.page,
          limit: filters.limit,
          q: filters.search,
          start_date: filters.start_date,
          end_date: filters.end_date
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      return response.data;
    }
  });
}

export type RecentActivityResponse = Activity[];

export type RecentActivityFilters = {
  start_date?: string;
  end_date?: string;
};

export function useRecentActivity(filters: RecentActivityFilters) {
  const { get } = useFetch();

  return useQuery<RecentActivityResponse>({
    queryKey: ['recent-activities'],
    queryFn: async () => {
      const response = await get<RecentActivityResponse>({
        url: '/api/admin/activities/recent',
        params: {
          start_date: filters?.start_date,
          end_date: filters?.end_date
        }
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      return response.data;
    }
  });
}
