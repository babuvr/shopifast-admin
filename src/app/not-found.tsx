'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="relative">
          <h1 className="text-[8rem] font-black text-primary/10 md:text-[12rem]">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary md:text-4xl">
              Page Not Found
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-lg text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved to a new location.
          </p>

          <div className="mx-auto h-1 w-16 rounded-full bg-primary/20" />

          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <Button
              onClick={() => router.back()}
              className="w-full sm:w-auto"
              size="lg"
            >
              Go Back
            </Button>
            <Button
              onClick={() => router.push('/dashboard')}
              variant="outline"
              className="w-full sm:w-auto"
              size="lg"
            >
              Return Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
