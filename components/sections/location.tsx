import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Navigation, Calendar, MapPin, Phone } from '@/components/ui/app-icons';
import { siteConfig, formatOpening } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { ZONES_PATH, communes } from '@/lib/local-seo';
import { SectionHeader } from '@/components/ui/section-header';
import { CallLink } from '@/components/analytics/call-link';
import { TownChips } from '@/components/sections/service-areas';

const mapEmbedUrl = `https://www.google.com/maps?q=${siteConfig.geo.latitude},${siteConfig.geo.longitude}&z=16&output=embed`;

/**
 * One compact joined block. Desktop: shop-front photo with the service area ("50 km") as
 * its footer | map | yellow info panel, then the main towns as one strip of chips.
 * Tablets: photo | info, then the map and the towns full width. Phones: stacked.
 */
export function Location() {
  const radiusKm = Math.round(siteConfig.serviceRadiusMeters / 1000);

  return (
    <section id="location" className="section-y bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Localisation"
          title={
            <>
              Nous trouver à <span className="text-primary">Argenteuil</span>
            </>
          }
          lead="Visitez notre atelier ou demandez une intervention à domicile."
        />

        {/*
          grid-cols-1 (= minmax(0, 1fr)) on phones: without it the single column grows to the width of
          the sideways-scrolling town chips (thousands of px) and stretches the photo, hours and buttons
          off-screen.
        */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-[minmax(0,320px)_minmax(0,1.3fr)_minmax(0,1fr)]">
          {/* Photo, with the service area along its bottom edge (shorter on phones) */}
          <div className="relative h-[480px] overflow-hidden bg-neutral-900 md:h-auto md:min-h-[600px]">
            <Image
              src="/docteur-atelier.jpg"
              alt="Technicien Docteur Pare-Brise devant l'atelier, 47 rue du Gibet à Argenteuil"
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-950 via-neutral-950/90 to-transparent px-5 pb-5 pt-16 text-white">
              <p className="eyebrow">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Zones d&apos;intervention
              </p>
              <div className="mt-2 flex items-end gap-3">
                <p className="font-display text-5xl font-extrabold leading-none text-accent">
                  {radiusKm} km
                </p>
                <h3 className="pb-0.5 font-display text-base font-bold uppercase leading-tight">
                  Autour de
                  <br />
                  notre atelier
                </h3>
              </div>
              {/* Phones: one short line, so the panel stays below the technician's face */}
              <p className="mt-2 text-xs text-white/80 md:hidden">
                {communes.length} communes desservies, sans supplément
              </p>
              <p className="mt-2 hidden text-xs leading-relaxed text-white/80 md:block">
                Atelier à {siteConfig.city}. Notre service mobile se déplace sans supplément dans{' '}
                {communes.length} communes, chez vous ou sur votre lieu de travail.
              </p>
              <Link href={ZONES_PATH} className={buttonClass({ size: 'sm', className: 'mt-3' })}>
                Toutes nos zones
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Map hidden on phones: the "Itinéraire" button opens Google Maps directly */}
          <div className="relative hidden min-h-[300px] bg-neutral-100 md:order-1 md:col-span-2 md:block lg:order-none lg:col-span-1">
            <iframe
              src={mapEmbedUrl}
              title="Localisation de l'atelier Docteur Pare-Brise à Argenteuil"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col gap-5 bg-accent p-6 text-neutral-900 md:p-7">
            <address className="space-y-3 not-italic">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="font-display text-lg font-bold leading-snug">
                  {siteConfig.addressLine1}
                  <br />
                  {siteConfig.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <CallLink className="font-display text-lg font-bold transition hover:text-primary">
                  {siteConfig.phone}
                </CallLink>
              </p>
            </address>

            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-t border-neutral-900/15 pt-4 text-sm">
              {siteConfig.openingHours.map((entry) => (
                <div key={entry.day} className="contents">
                  <dt className="text-neutral-800">{entry.day}</dt>
                  <dd
                    className={
                      entry.open
                        ? 'text-right font-bold text-neutral-900'
                        : 'text-right font-semibold text-primary'
                    }
                  >
                    {formatOpening(entry)}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Phones: the two buttons side by side, with a shorter label */}
            <div className="mt-auto grid grid-cols-2 gap-3 md:grid-cols-1">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass({ variant: 'secondary', className: 'max-md:px-3' })}
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
                Itinéraire
              </a>
              <Link href="/rendez-vous" className={buttonClass({ className: 'max-md:px-3' })}>
                <Calendar className="h-5 w-5" aria-hidden="true" />
                <span className="md:hidden">Rendez-vous</span>
                <span className="hidden md:inline">Prendre rendez-vous</span>
              </Link>
            </div>
          </div>

          <TownChips className="min-w-0 md:order-2 md:col-span-2 lg:order-none lg:col-span-3" />
        </div>
      </div>
    </section>
  );
}
