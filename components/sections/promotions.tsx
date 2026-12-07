import Link from 'next/link';
import { ArrowRight } from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { headlineOffer, smallOffers } from '@/lib/offers';
import { SectionHeader } from '@/components/ui/section-header';
import { OfferDeck } from '@/components/sections/offer-deck';

/**
 * Offers like a shop-window poster: the headline offer as one big black panel,
 * the three others stacked beside it. Same joined-grid construction as the
 * yellow "Comment ça marche" cards, but not four identical columns.
 * Phones get the four offers as a deck of cards instead (OfferDeck).
 */
export function Promotions() {
  const HeadlineIcon = headlineOffer.icon;

  return (
    <section className="section-y bg-neutral-50">
      <div className="container-page">
        <SectionHeader
          eyebrow="Offres"
          title={
            <>
              Offres <span className="text-primary">exceptionnelles</span>
            </>
          }
          lead="Profitez de nos promotions et économisez sur vos interventions."
        />

        {/* Phones: the four offers stack up on each other as the visitor scrolls */}
        <OfferDeck className="md:hidden" />

        {/* Tablets and computers: big offer + the three others in one joined grid */}
        <div className="hidden gap-px overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-800 md:grid lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-between gap-8 bg-neutral-950 p-8 text-white md:p-10">
            <div>
              <HeadlineIcon className="h-9 w-9 text-accent" aria-hidden="true" />
              <p className="mt-6 font-display text-7xl font-extrabold leading-none text-accent md:text-8xl">
                {headlineOffer.value}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase text-white md:text-3xl">
                {headlineOffer.title}
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/75">{headlineOffer.description}</p>
            </div>
            <Link
              href="/rendez-vous"
              className={buttonClass({ size: 'lg', className: 'self-start' })}
            >
              Profiter des offres
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="grid gap-px bg-neutral-800">
            {smallOffers.map((offer) => {
              const Icon = offer.icon;
              return (
                <li
                  key={offer.title}
                  className="flex items-start gap-5 bg-neutral-950 p-6 text-white md:p-8"
                >
                  <span className="w-24 shrink-0 font-display text-5xl font-extrabold leading-none text-accent">
                    {offer.value}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                      <Icon className="h-5 w-5 text-white/70" aria-hidden="true" />
                      {offer.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      {offer.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-4 text-sm text-neutral-500">
          Offres soumises à conditions, selon votre contrat d&apos;assurance.
        </p>
      </div>
    </section>
  );
}
