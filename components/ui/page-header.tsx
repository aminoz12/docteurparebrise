import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Shared header for inner pages: eyebrow pill, uppercase title, lead paragraph. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header
      className={cn(
        'mb-8 max-w-3xl md:mb-10',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p className="eyebrow mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h1 className="page-title text-balance">{title}</h1>
      <span
        aria-hidden="true"
        className={cn('mt-4 block h-1 w-12 rounded-full bg-accent', align === 'center' && 'mx-auto')}
      />
      {lead && <p className="lead mt-4">{lead}</p>}
      {children}
    </header>
  );
}
