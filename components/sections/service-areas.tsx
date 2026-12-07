import { Fragment, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from '@/components/ui/app-icons';
import { siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import {
  ZONES_PATH,
  cityPath,
  communes,
  deptPath,
  findCommune,
  getDepartement,
  hasCityPage,
  slugify,
} from '@/lib/local-seo';
import { cn } from '@/lib/utils';

/** Main towns served, grouped by département, each with the page it links to. */
function townGroups() {
  return siteConfig.serviceDepartments
    .map((department) => {
      const dept = getDepartement(slugify(department.name));
      const towns = siteConfig.serviceAreas
        .filter((area) => area.department === department.code)
        .map((area) => {
          const commune = findCommune(area.city, area.department);
          // Paris has one page per arrondissement: link the chip to the Paris hub.
          const href =
            commune && hasCityPage(commune) ? cityPath(commune.slug) : dept ? deptPath(dept.slug) : null;
          const label = area.city === 'Paris' ? 'Paris · 20 arrondissements' : area.city;
          return { label, href };
        });
      return { ...department, dept, towns };
    })
    .filter((group) => group.towns.length > 0);
}

/**
 * "Zones d'intervention" block: a black panel with the radius (like the
 * footer), joined to a white panel listing the main towns as chips, grouped
 * by département. Each chip links to the town's local page.
 */
export function ServiceAreas({ className }: { className?: string }) {
  const radiusKm = Math.round(siteConfig.serviceRadiusMeters / 1000);
  const groups = townGroups();

  const chip =
    'inline-flex items-center rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-accent';

  return (
    <div
      className={cn(
        'grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]',
        className,
      )}
    >
      {/* Radius, like the footer */}
      <div className="flex flex-col bg-neutral-950 p-6 text-white md:p-8">
        <p className="eyebrow">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Zones d&apos;intervention
        </p>
        <p className="mt-4 font-display text-7xl font-extrabold leading-none text-accent">
          {radiusKm} km
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight">
          Autour de notre atelier
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/75">
          Atelier à {siteConfig.city}. Notre service mobile se déplace sans supplément dans{' '}
          {communes.length} communes, chez vous ou sur votre lieu de travail.
        </p>
        <Link href={ZONES_PATH} className={buttonClass({ className: 'mt-6 self-start lg:mt-auto' })}>
          Toutes nos zones
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Main towns, grouped by département */}
      <div className="grid gap-x-8 gap-y-6 bg-white p-6 sm:grid-cols-2 md:p-8">
        {groups.map((group) => (
          <div key={group.code}>
            <h4 className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-base font-extrabold text-neutral-900">
                {group.code}
              </span>
              {group.dept ? (
                <Link
                  href={deptPath(group.dept.slug)}
                  className="font-display text-lg font-bold text-neutral-900 hover:text-primary"
                >
                  {group.name}
                </Link>
              ) : (
                <span className="font-display text-lg font-bold text-neutral-900">{group.name}</span>
              )}
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.towns.map((town) => (
                <li key={town.label}>
                  {town.href ? (
                    <Link href={town.href} className={chip}>
                      {town.label}
                    </Link>
                  ) : (
                    <span className={chip}>{town.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Compact version for the home "Nous trouver" block: one strip of small chips
 * scrolling non-stop, each département introduced by a black label with its
 * yellow code.
 */
export function TownChips({ className }: { className?: string }) {
  const groups = townGroups();
  const chip =
    'inline-flex items-center whitespace-nowrap rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm font-semibold text-neutral-800 transition hover:border-neutral-900 hover:bg-accent';

  return (
    <div className={cn('bg-white p-5 md:px-6', className)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h3 className="font-display text-lg font-bold uppercase leading-tight text-neutral-900">
          Principales villes desservies
        </h3>
        <Link
          href={ZONES_PATH}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-900 hover:text-primary"
        >
          Voir toutes les villes
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      {/*
        One line that scrolls non-stop (same marquee as the insurer logos). The chips are rendered
        twice so the loop is seamless; the copy is hidden from screen readers and the keyboard.
        Hover, touch or keyboard focus pauses it; with reduced motion it stops and can be swiped.
      */}
      <div className="-mx-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto md:-mx-6">
        <ul
          aria-label="Principales villes desservies"
          style={{ '--marquee-duration': '70s' } as CSSProperties}
          className="animate-marquee flex w-max items-center gap-1.5 pr-1.5 focus-within:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:animate-none"
        >
          {[0, 1].map((copy) =>
            groups.map((group) => {
              const duplicate = copy === 1;
              const label = (
                <>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent font-display text-xs font-extrabold text-neutral-900">
                    {group.code}
                  </span>
                  {group.name}
                </>
              );
              const labelClass =
                'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-neutral-950 py-1 pl-1 pr-3 text-sm font-bold text-white';
              const hidden = duplicate ? 'motion-reduce:hidden' : undefined;
              return (
                <Fragment key={`${copy}-${group.code}`}>
                  {/* ml-2 on every label (copy included) keeps the spacing even across the loop */}
                  <li className={cn('ml-2 shrink-0', hidden)} aria-hidden={duplicate || undefined}>
                    {group.dept ? (
                      <Link
                        href={deptPath(group.dept.slug)}
                        tabIndex={duplicate ? -1 : undefined}
                        className={cn(labelClass, 'hover:text-accent')}
                      >
                        {label}
                      </Link>
                    ) : (
                      <span className={labelClass}>{label}</span>
                    )}
                  </li>
                  {group.towns.map((town) => (
                    <li
                      key={`${copy}-${town.label}`}
                      className={cn('shrink-0', hidden)}
                      aria-hidden={duplicate || undefined}
                    >
                      {town.href ? (
                        <Link href={town.href} tabIndex={duplicate ? -1 : undefined} className={chip}>
                          {town.label}
                        </Link>
                      ) : (
                        <span className={chip}>{town.label}</span>
                      )}
                    </li>
                  ))}
                </Fragment>
              );
            }),
          )}
        </ul>
      </div>
    </div>
  );
}
