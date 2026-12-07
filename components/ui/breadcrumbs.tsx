import Link from 'next/link';
import { ChevronRight } from '@/components/ui/app-icons';
import { cn } from '@/lib/utils';
import type { Crumb } from '@/lib/schema';

/**
 * Visible breadcrumb trail. Mirrors the BreadcrumbList JSON-LD emitted by the
 * page so the markup and the structured data always agree (a Google
 * requirement for rich results). "Accueil" is prepended automatically.
 */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const trail: Crumb[] = [{ name: 'Accueil', path: '/' }, ...items];
  return (
    <nav aria-label="Fil d'Ariane" className={cn('mb-6 text-sm text-neutral-500', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
              )}
              {isLast ? (
                <span aria-current="page" className="font-semibold text-neutral-800">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.path} className="transition hover:text-primary">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
