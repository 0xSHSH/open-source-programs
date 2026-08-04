import type { ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b pt-10 pb-8">
      <div className="flex flex-col gap-2">
        {eyebrow ? <span className="mono-label text-brand">{eyebrow}</span> : null}
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="text-muted-foreground max-w-3xl leading-relaxed">{description}</p>
      </div>
      {children}
    </header>
  );
}
