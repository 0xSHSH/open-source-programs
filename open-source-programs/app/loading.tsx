import { Skeleton } from '@/components/ui/skeleton';

export default function RootLoading() {
  return (
    <div className="flex flex-col gap-12 pt-14">
      <div className="flex flex-col gap-5">
        <Skeleton className="h-6 w-64 rounded-full" />
        <Skeleton className="h-16 w-full max-w-3xl" />
        <Skeleton className="h-12 w-full max-w-2xl" />
        <Skeleton className="h-11 w-full max-w-xl" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-24 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-56 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
