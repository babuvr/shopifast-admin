import { useQuery } from '@tanstack/react-query';
import { useFetch } from './use-fetch';

export type AnalyticsResponse = {
  total_install: number;
  install_growth: number;
  total_uninstall: number;
  uninstall_growth: number;
  active_merchants: number;
  merchants_growth: number;
  total_earning: number;
  earning_growth: number;
};

export type AnalyticsFilters = {
  start_date?: string;
  end_date?: string;
};

export function useAnalytics(filters: AnalyticsFilters) {
  const { get } = useFetch();

  return useQuery<AnalyticsResponse>({
    queryKey: ['analytics'],
    queryFn: async () => {
      const response = await get<AnalyticsResponse>({
        url: '/api/admin/analytics',
        params: {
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

export type InstallationResponse = {
  metrics: {
    date: string;
    installs: number;
    uninstalls: number;
  }[];
  totals: {
    installs: number;
    uninstalls: number;
  };
};

// installations
export function useInstallations(filters: AnalyticsFilters) {
  const { get } = useFetch();

  return useQuery<InstallationResponse>({
    queryKey: ['installations'],
    queryFn: async () => {
      const response = await get<InstallationResponse>({
        url: '/api/admin/installations',
        params: {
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
