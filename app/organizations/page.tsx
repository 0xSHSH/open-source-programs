import { Building2 } from 'lucide-react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { TagList } from '@/components/shared/tag-list';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getOrganizations } from '@/lib/programs';
import { buildMetadata } from '@/lib/seo';
import { pluralize } from '@/utils/format';

export const metadata = buildMetadata({
  title: 'Organizations running open source programs',
  description:
    'Every organization in the directory, the programs they run and the technologies their contributors work with.',
  path: '/organizations',
});

export default function OrganizationsPage() {
  const organizations = getOrganizations();

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        eyebrow="Directory"
        title="Organizations"
        description="Some organizations run several programs across the year. If one deadline passes, another is usually a few months away."
      />

      <div className="card-grid">
        {organizations.map((organization) => (
          <Card key={organization.id} id={organization.id} className="scroll-mt-24">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="flex items-start gap-2 text-sm">
                  <Building2 className="text-brand mt-0.5 size-4 shrink-0" />
                  {organization.name}
                </CardTitle>
                <Badge variant="muted" className="tabular-nums">
                  {organization.programCount}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <ul className="flex flex-col gap-1.5">
                {organization.programs.map((program) => (
                  <li key={program.id}>
                    <Link
                      href={'/programs/' + program.id}
                      className="hover:text-brand text-sm transition-colors"
                    >
                      {program.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground text-xs">
                {pluralize(organization.paidPrograms, 'paid program')} of {organization.programCount}
              </p>
              <TagList tags={organization.technologies} max={5} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
