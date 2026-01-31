'use client';
import React from 'react';
import ThemeProvider from './ThemeToggle/theme-provider';
import { ClerkProvider } from '@clerk/nextjs';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export default function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 1
      }
    }
  });

  return (
    <>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ClerkProvider
          publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
        >
          <QueryClientProvider client={queryClient}>
            {children}
          </QueryClientProvider>
        </ClerkProvider>
      </ThemeProvider>
    </>
  );
}
