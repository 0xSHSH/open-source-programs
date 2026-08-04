import { ArticlesSection } from '@/components/home/articles-section';
import { CategoryGrid } from '@/components/home/category-grid';
import { FeaturedPrograms } from '@/components/home/featured-programs';
import { Hero } from '@/components/home/hero';
import { LatestOpportunities } from '@/components/home/latest-opportunities';
import { QuickNav } from '@/components/home/quick-nav';
import { RoadmapPreview } from '@/components/home/roadmap-preview';
import { StatsSection } from '@/components/home/stats-section';
import { RecentlyViewed } from '@/components/programs/recently-viewed';
import { getAllArticles } from '@/lib/articles';
import { getFeaturedPrograms, getProgramStats, getUpcomingDeadlines } from '@/lib/programs';
import { getResourceCategoryCounts, getResourceStats } from '@/lib/resources';
import { getRoadmapChecklistTotal, getRoadmapStages } from '@/lib/roadmap';

export default function HomePage() {
  const stats = getProgramStats();
  const featured = getFeaturedPrograms(4);
  const deadlines = getUpcomingDeadlines(5);
  const resourceCounts = getResourceCategoryCounts();
  const resourceStats = getResourceStats();
  const stages = getRoadmapStages();
  const articles = getAllArticles().slice(0, 6);

  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <Hero stats={stats} />
      <StatsSection
        stats={stats}
        resourceCount={resourceStats.total}
        checklistCount={getRoadmapChecklistTotal()}
      />
      <FeaturedPrograms programs={featured} />
      <LatestOpportunities programs={deadlines} />
      <CategoryGrid counts={resourceCounts} />
      <RoadmapPreview stages={stages} />
      <ArticlesSection articles={articles} />
      <QuickNav />
      <RecentlyViewed />
    </div>
  );
}
