'use client';
import { RecentActivityResponse } from '@/lib/hooks/use-activity';
import { formatDistanceToNow } from 'date-fns';
import { Card } from '@/components/ui/card';
import { Activity } from 'lucide-react';

export default function RecentActivities({
  data,
  isLoading
}: {
  data?: RecentActivityResponse;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(4)].map((_, index) => (
          <Card key={index} className="p-4">
            <div className="flex animate-pulse items-center">
              <div className="h-9 w-9 rounded-full bg-gray-200" />
              <div className="ml-4 flex-1 space-y-1">
                <div className="h-4 w-1/4 rounded bg-gray-200" />
                <div className="h-4 w-1/2 rounded bg-gray-200" />
              </div>
              <div className="ml-auto text-right">
                <div className="h-4 w-16 rounded bg-gray-200" />
              </div>
            </div>
          </Card>
        ))}
      </div>
    );
  }

  const formatActivityTitle = (title: string) => {
    return title.length > 40 ? title.substring(0, 40) + '...' : title;
  };

  return (
    <div className="space-y-4">
      {data?.map((activity) => (
        <div key={activity.id} className="overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              <Activity className="h-4 w-4 text-primary" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium">
                {formatActivityTitle(activity.title)}
              </div>
              <p className="truncate text-sm font-light text-muted-foreground">
                {activity.details}...
              </p>
            </div>

            <div className="flex-shrink-0 text-right">
              <time className="whitespace-nowrap text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(activity.createdAt), {
                  addSuffix: true
                })}
              </time>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
