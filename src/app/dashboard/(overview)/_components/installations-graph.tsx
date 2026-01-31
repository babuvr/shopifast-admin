'use client';
import React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from '@/components/ui/chart';
import { InstallationResponse } from '@/lib/hooks/use-analytics';

const chartConfig = {
  // views: {
  //   label: 'Installation Activity'
  // },
  installs: {
    label: 'Installations',
    color: 'hsl(var(--chart-1))'
  },
  uninstalls: {
    label: 'Uninstallations',
    color: 'hsl(var(--chart-2))'
  }
} satisfies ChartConfig;

export function InstallationGraph({
  data,
  isLoading
}: {
  data?: InstallationResponse;
  isLoading?: boolean;
}) {
  const [activeChart, setActiveChart] = React.useState('installs');

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
          <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
            <div className="h-6 w-32 rounded-md bg-muted/20"></div>
            <div className="mt-2 h-4 w-48 rounded-md bg-muted/20"></div>
          </div>
          <div className="flex">
            {[1, 2].map((_, index) => (
              <div
                key={index}
                className="flex flex-1 flex-col justify-center gap-1 px-6 py-4 sm:px-8 sm:py-6"
              >
                <div className="h-4 w-20 rounded-md bg-muted/20"></div>
                <div className="mt-2 h-6 w-16 rounded-md bg-muted/20"></div>
              </div>
            ))}
          </div>
        </CardHeader>
        <CardContent className="px-2 sm:p-6">
          <div className="h-[280px] w-full rounded-md bg-muted/20"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Installation Metrics</CardTitle>
          <CardDescription>
            Showing installation activity for the last period
          </CardDescription>
        </div>
        <div className="flex">
          {['installs', 'uninstalls'].map((key) => {
            const chart = key as keyof typeof chartConfig;

            return (
              <button
                key={key}
                data-active={activeChart === chart}
                className="relative flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-xs text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg font-bold leading-none sm:text-3xl">
                  {data?.totals[chart].toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[280px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={data?.metrics}
            margin={{
              left: 12,
              right: 12
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric'
                });
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    });
                  }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
