import Link from 'next/link';
import { FOOTER_LINKS, siteConfig } from '@/constants';
import { formatDate } from '@/utils/date';
import { DATA_REVIEWED } from '@/constants';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="bg-brand text-brand-foreground grid size-6 place-items-center rounded-md text-[0.625rem] font-bold">
              OS
            </span>
            {siteConfig.name}
          </div>
          <p className="text-muted-foreground max-w-xs text-sm leading-relaxed">{siteConfig.description}</p>
          <p className="text-muted-foreground mono-label">Data reviewed {formatDate(DATA_REVIEWED)}</p>
        </div>

        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title} className="flex flex-col gap-3">
            <h2 className="mono-label text-foreground">{group.title}</h2>
            <ul className="flex flex-col gap-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t">
        <div className="text-muted-foreground mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            Always confirm dates on the official program site before applying. Deadlines marked as expected are
            informed estimates.
          </p>
          <p>Built for contributors, not for ads.</p>
        </div>
      </div>
    </footer>
  );
}
