import { Suspense } from 'react';
import SearchResults from './search-results';
import { Skeleton } from '@/components/ui/skeleton';

export default function SearchPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams?.q === 'string' ? searchParams.q : '';

  return (
    <div className="container mx-auto px-4 py-8">
      <Suspense fallback={<SearchSkeleton query={query} />}>
        <SearchResults query={query} />
      </Suspense>
    </div>
  );
}

function SearchSkeleton({ query }: { query: string }) {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold font-headline text-secondary">
        Searching for: "{query}"
      </h1>
      <p className="mt-2 text-lg text-muted-foreground">
        Getting the best results for you...
      </p>
      
      <div className="mt-8">
        <Skeleton className="h-8 w-1/3 mb-4" />
        <div className="flex gap-2 mb-8">
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-8 w-28" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[250px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
