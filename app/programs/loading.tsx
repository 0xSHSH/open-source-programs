import { ProgramGridSkeleton } from '@/components/programs/program-card-skeleton';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProgramsLoading() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4 border-b pt-10 pb-8">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-4 w-full max-w-2xl" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 rounded-xl" />
          ))}
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-[17rem_1fr]">
        <Skeleton className="hidden h-[32rem] rounded-xl lg:block" />
        <div className="flex flex-col gap-5">
          <Skeleton className="h-10 w-full" />
          <ProgramGridSkeleton />
        </div>
      </div>
    </div>
  );
}
