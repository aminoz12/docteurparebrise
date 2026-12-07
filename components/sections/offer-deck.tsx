import Link from 'next/link';
import { ArrowRight } from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { headlineOffer, smallOffers } from '@/lib/offers';
import { cn } from '@/lib/utils';

const offers = [headlineOffer, ...smallOffers];

/**
 * Phones only: the four offers stack up as the visitor scrolls. Each card is
 * sticky just under the sticky header (4rem on phones), 0.75rem lower than the
 * one before, so the next card slides up over it and leaves its top edge
 * showing, like a deck of cards. Pure CSS, no timer. Cards alternate black and
 * yellow so each edge in the stack reads clearly.
 */
export function OfferDeck({ className }: { className?: string }) {
  return (
    <ul className={cn('space-y-4', className)}>
      {offers.map((offer, i) => {
        const Icon = offer.icon;
        const yellow = i % 2 === 1;
        return (
          <li
            key={offer.title}
            style={{ top: `calc(4.75rem + ${i * 0.75}rem)` }}
            className={cn(
              'sticky flex flex-col rounded-3xl border p-6 shadow-large',
              yellow
                ? 'border-accent-dark/40 bg-accent text-neutral-900'
                : 'border-white/10 bg-neutral-950 text-white',
            )}
          >
            <Icon className={cn('h-8 w-8', yellow ? 'text-neutral-900' : 'text-accent')} aria-hidden="true" />
            <p
              className={cn(
                'mt-4 font-display text-6xl font-extrabold leading-none',
                yellow ? 'text-primary' : 'text-accent',
              )}
            >
              {offer.value}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-tight">{offer.title}</h3>
            <p
              className={cn(
                'mb-6 mt-2 text-sm leading-relaxed',
                yellow ? 'text-neutral-800' : 'text-white/75',
              )}
            >
              {offer.description}
            </p>
            <Link
              href="/rendez-vous"
              className={buttonClass({
                variant: yellow ? 'secondary' : 'primary',
                className: 'mt-auto self-start',
              })}
            >
              Profiter des offres
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
