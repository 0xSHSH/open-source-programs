import { BookmarksView } from '@/components/bookmarks/bookmarks-view';
import { RecentlyViewed } from '@/components/programs/recently-viewed';
import { PageHeader } from '@/components/shared/page-header';
import { getAllPrograms } from '@/lib/programs';
import { getAllResources } from '@/lib/resources';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Your bookmarks',
  description: 'The programs and resources you saved, stored locally in your browser.',
  path: '/bookmarks',
});

export default function BookmarksPage() {
  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Saved"
        title="Your shortlist"
        description="Bookmarked programs and favourite resources live here. Everything is stored in this browser with localStorage, so there is no account and nothing leaves your device."
      />
      <BookmarksView programs={getAllPrograms()} resources={getAllResources()} />
      <RecentlyViewed />
    </div>
  );
}
