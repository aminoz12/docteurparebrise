import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Shared header for homepage sections.
 *
 * Default: label, title, yellow bar and the lead text directly underneath,
 * all left-aligned so the sentence reads with its title. An optional `aside`
 * (a widget such as the Google rating, never body text) sits on the right.
 * The centred variant is kept for "Comment ça marche".
 */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  aside,
  align = 'left',
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  /** 'split' is kept as an alias of 'left' for existing callers. */
  align?: 'left' | 'split' | 'center';
  className?: string;
}) {
  const label = eyebrow && (
    <p className="eyebrow mb-3">
      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
      {eyebrow}
    </p>
  );

  if (align === 'center') {
    return (
      <div className={cn('mx-auto mb-8 max-w-3xl text-center md:mb-10', className)}>
        {label}
        <h2 className="section-title text-balance">{title}</h2>
        <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-12 rounded-full bg-accent" />
        {lead && <p className="lead mx-auto mt-4 max-w-2xl">{lead}</p>}
        {aside}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'mb-8 md:mb-10',
        aside ? 'grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12' : undefined,
        className,
      )}
    >
      <div className="max-w-3xl">
        {label}
        <h2 className="section-title text-balance">{title}</h2>
        <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-accent" />
        {lead && <p className="lead mt-4 max-w-2xl text-neutral-700">{lead}</p>}
      </div>
      {aside && <div>{aside}</div>}
    </div>
  );
}
