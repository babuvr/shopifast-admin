'use client';
import React, { useEffect, useState } from 'react';
import { CalendarDateRangePicker } from '@/components/date-range-picker';
import PageContainer from '@/components/layout/page-container';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Store, CreditCard, CloudDownload, Trash2 } from 'lucide-react';
import {
  AnalyticsResponse,
  useAnalytics,
  useInstallations
} from '@/lib/hooks/use-analytics';
import RecentActivities from './recent-activities';
import { InstallationGraph } from './installations-graph';
import { useRecentActivity } from '@/lib/hooks/use-activity';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { DateRange } from 'react-day-picker';

const DashboardCardSkeleton = () => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <div className="h-4 w-24 animate-pulse rounded bg-muted" />
      <div className="h-4 w-4 animate-pulse rounded bg-muted" />
    </CardHeader>
    <CardContent>
      <div className="mb-2 h-8 w-32 animate-pulse rounded bg-muted" />
      <div className="h-3 w-28 animate-pulse rounded bg-muted" />
    </CardContent>
  </Card>
);

const DashboardHeader = ({
  analytics,
  isLoading
}: {
  analytics?: AnalyticsResponse;
  isLoading: boolean;
}) => {
  const formatCurrency = (amount?: number) => {
    if (amount === undefined) return '';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatGrowth = (value?: number) => {
    if (value === undefined) return '';
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value}%`;
  };

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, index) => (
          <DashboardCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: 'Total Earnings',
      icon: CreditCard,
      value: formatCurrency(analytics?.total_earning),
      growth: formatGrowth(analytics?.earning_growth)
    },
    {
      title: 'Active Merchants',
      icon: Store,
      value: analytics?.active_merchants,
      growth: formatGrowth(analytics?.merchants_growth)
    },
    {
      title: 'Total Installations',
      icon: CloudDownload,
      value: analytics?.total_install,
      growth: formatGrowth(analytics?.install_growth)
    },
    {
      title: 'Total Uninstalls',
      icon: Trash2,
      value: analytics?.total_uninstall,
      growth: formatGrowth(analytics?.uninstall_growth)
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">
              {card.growth} from last period
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default function ShopifyAppDashboard() {
  const [dates, setDates] = useState<{ from?: string; to?: string }>({});
  const {
    data: analytics,
    isLoading: analyticsLoading,
    refetch: refetchAnalytics,
    isFetching: isAnalyticsFetching
  } = useAnalytics({
    start_date: dates?.from?.toString(),
    end_date: dates?.to?.toString()
  });

  const {
    data: installations,
    isLoading: installationsLoading,
    refetch: refetchInstallations,
    isFetching: isInstallationsFetching
  } = useInstallations({
    start_date: dates?.from?.toString(),
    end_date: dates?.to?.toString()
  });

  const {
    data: recentActivities,
    isLoading: recentActivitiesLoading,
    refetch: refetchRecentActivities,
    isFetching: isRecentActivitiesFetching
  } = useRecentActivity({
    start_date: dates?.from?.toString(),
    end_date: dates?.to?.toString()
  });

  const isLoading =
    analyticsLoading ||
    installationsLoading ||
    recentActivitiesLoading ||
    isAnalyticsFetching ||
    isInstallationsFetching ||
    isRecentActivitiesFetching;

  const refetchData = async () => {
    await Promise.all([
      refetchAnalytics(),
      refetchInstallations(),
      refetchRecentActivities()
    ]);
  };

  const handleDateRangeChange = (range: DateRange | undefined) => {
    const formatDate = (date?: Date) => {
      if (!date) return undefined;
      return date.toISOString().split('T')[0]; // This will give you YYYY-MM-DD
    };

    setDates({
      from: formatDate(range?.from),
      to: formatDate(range?.to)
    });
  };

  useEffect(() => {
    refetchData();
  }, [dates]);

  return (
    <PageContainer scrollable>
      <div className="space-y-2">
        <div className="flex items-center justify-between space-y-2">
          <div className="flex items-center">
            <h2 className="text-2xl font-bold tracking-tight">
              Shopify App Admin
            </h2>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    onClick={refetchData}
                    variant={'ghost'}
                    className="p-0 hover:bg-transparent"
                    disabled={isLoading}
                  >
                    <RotateCcw
                      className={cn(
                        'ml-2 h-4 w-4',

                        isLoading && 'animate-spin'
                      )}
                    />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Refresh Dashboard</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="hidden items-center space-x-2 md:flex">
            <CalendarDateRangePicker onDateChange={handleDateRangeChange} />
          </div>
        </div>
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            <DashboardHeader
              analytics={analytics}
              isLoading={analyticsLoading}
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
              <div className="col-span-4">
                <InstallationGraph
                  data={installations}
                  isLoading={installationsLoading}
                />
              </div>
              <Card className="col-span-4 md:col-span-3">
                <CardHeader>
                  <CardTitle>Recent Activities</CardTitle>
                  <CardDescription>
                    Latest shop and subscription updates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentActivities
                    data={recentActivities}
                    isLoading={recentActivitiesLoading}
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
