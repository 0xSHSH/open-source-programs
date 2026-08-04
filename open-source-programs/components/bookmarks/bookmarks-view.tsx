'use client';

import { Bookmark, Star, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { ProgramCard } from '@/components/programs/program-card';
import { ResourceCard } from '@/components/resources/resource-card';
import { EmptyState } from '@/components/shared/empty-state';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBookmarks, useFavouriteResources } from '@/hooks/use-bookmarks';
import type { Program, Resource } from '@/types';

interface BookmarksViewProps {
  programs: Program[];
  resources: Resource[];
}

export function BookmarksView({ programs, resources }: BookmarksViewProps) {
  const { bookmarks, clear, hydrated } = useBookmarks();
  const { favourites, clear: clearFavourites, hydrated: favouritesHydrated } = useFavouriteResources();

  if (!hydrated || !favouritesHydrated) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-56 rounded-xl" />
        ))}
      </div>
    );
  }

  const savedPrograms = programs.filter((program) => bookmarks.includes(program.id));
  const savedResources = resources.filter((resource) => favourites.includes(resource.id));

  return (
    <Tabs defaultValue="programs">
      <TabsList className="sm:w-auto">
        <TabsTrigger value="programs" className="gap-1.5">
          <Bookmark className="size-4" />
          Programs
          <span className="tabular-nums opacity-70">{savedPrograms.length}</span>
        </TabsTrigger>
        <TabsTrigger value="resources" className="gap-1.5">
          <Star className="size-4" />
          Resources
          <span className="tabular-nums opacity-70">{savedResources.length}</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="programs" className="flex flex-col gap-4">
        {savedPrograms.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title="No saved programs yet"
            description="Use the bookmark icon on any program card to build your own shortlist. It is stored in this browser only."
            action={
              <Button asChild variant="brand" size="sm">
                <Link href="/programs">Browse programs</Link>
              </Button>
            }
          />
        ) : (
          <>
            <div className="flex justify-end">
              <Button variant="ghost" size="sm" onClick={clear}>
                <Trash2 className="size-3.5" />
                Clear all
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {savedPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          </>
        )}
      </TabsContent>

      <TabsContent value="resources" className="flex flex-col gap-4">
        {savedResources.length === 0 ? (
          <EmptyState
            icon={Star}
            title="No favourite resources yet"
            description="Star any resource in the learning hub to keep it here for your next study session."
            action={
              <Button asChild variant="brand" size="sm">
                <Link href="/resources">Open the hub</Link>
              </Button>
            }
          />
        ) : (
          <>
            <div className="flex justify-end">
              <Button variant="ghost" size="sm" onClick={clearFavourites}>
                <Trash2 className="size-3.5" />
                Clear all
              </Button>
            </div>
            <div className="card-grid">
              {savedResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          </>
        )}
      </TabsContent>
    </Tabs>
  );
}
