'use client';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon } from '@radix-ui/react-icons';
import { X } from 'lucide-react';
import {
  format,
  subDays,
  subMonths,
  startOfDay,
  endOfDay,
  startOfMonth,
  startOfQuarter,
  startOfYear
} from 'date-fns';
import * as React from 'react';
import { DateRange } from 'react-day-picker';

export function CalendarDateRangePicker({
  className,
  onDateChange
}: React.HTMLAttributes<HTMLDivElement> & {
  onDateChange?: (date: DateRange | undefined) => void;
}) {
  const [date, setDate] = React.useState<DateRange | undefined>();

  const handleDateChange = (newDate: DateRange | undefined) => {
    setDate(newDate);
    if (onDateChange) {
      onDateChange(newDate);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent the popover from opening
    handleDateChange(undefined);
  };

  const quickRanges = [
    {
      label: 'Today',
      range: () => ({ from: startOfDay(new Date()), to: endOfDay(new Date()) })
    },
    {
      label: 'Last 7 Days',
      range: () => ({
        from: subDays(startOfDay(new Date()), 7),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Last 14 Days',
      range: () => ({
        from: subDays(startOfDay(new Date()), 14),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Last 30 Days',
      range: () => ({
        from: subDays(startOfDay(new Date()), 30),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Last 3 Months',
      range: () => ({
        from: subMonths(startOfDay(new Date()), 3),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Last 12 Months',
      range: () => ({
        from: subMonths(startOfDay(new Date()), 12),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Month to Date',
      range: () => ({
        from: startOfMonth(new Date()),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Quarter to Date',
      range: () => ({
        from: startOfQuarter(new Date()),
        to: endOfDay(new Date())
      })
    },
    {
      label: 'Year to Date',
      range: () => ({ from: startOfYear(new Date()), to: endOfDay(new Date()) })
    },
    {
      label: 'All Time',
      range: () => ({ from: undefined, to: endOfDay(new Date()) })
    }
  ];

  return (
    <div className={cn('grid gap-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <div className="relative flex w-[260px]">
            <Button
              id="date"
              variant={'outline'}
              className={cn(
                'w-full justify-start pr-8 text-left font-normal',
                !date && 'text-muted-foreground'
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, 'LLL dd, y')} -{' '}
                    {format(date.to, 'LLL dd, y')}
                  </>
                ) : (
                  format(date.from, 'LLL dd, y')
                )
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
            {date && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 h-full px-2 hover:bg-transparent"
                onClick={handleClear}
              >
                <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
              </Button>
            )}
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <div className="flex">
            <div className="max-w-[150px] space-y-0 border-r p-2">
              {quickRanges.map((quickRange) => (
                <Button
                  key={quickRange.label}
                  variant="ghost"
                  size={'sm'}
                  className="w-full justify-start"
                  onClick={() => handleDateChange(quickRange.range())}
                >
                  {quickRange.label}
                </Button>
              ))}
            </div>
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={handleDateChange}
              numberOfMonths={2}
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
