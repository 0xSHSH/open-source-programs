import { ProgramCard } from '@/components/programs/program-card';
import { Reveal } from '@/components/shared/reveal';
import { SectionHeading } from '@/components/shared/section-heading';
import type { Program } from '@/types';

export function FeaturedPrograms({ programs }: { programs: Program[] }) {
  return (
    <section aria-labelledby="featured-heading" className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Featured"
        title="Programs worth building a plan around"
        description="The flagship programs with the largest stipends, strongest mentorship and clearest career outcomes."
        action={{ href: '/programs', label: 'All programs' }}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {programs.map((program, index) => (
          <Reveal key={program.id} delay={index * 0.06}>
            <ProgramCard program={program} priority={index < 2} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
