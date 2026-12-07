import type { CSSProperties } from 'react';
import { Gift, Users, Wallet, type AppIcon } from '@/components/ui/app-icons';

const promotions: { text: string; icon: AppIcon }[] = [
  { text: 'Rien à avancer', icon: Wallet },
  { text: '50 € offerts par ami parrainé', icon: Users },
  { text: "Jusqu'à 200 € remboursés", icon: Gift },
];

/**
 * Promo strip. Sits in the normal flow above the sticky header, so it scrolls
 * away instead of permanently eating screen height. Bold condensed uppercase
 * (like the section titles) and a darker bottom edge so it reads as a sign
 * against the black header.
 */
export function PromotionalBar() {
  const item = (
    { text, icon: Icon }: (typeof promotions)[number],
    key: string,
    hidden = false,
    className = '',
  ) => (
    <li
      key={key}
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-2 whitespace-nowrap ${className}`}
    >
      <Icon className="h-5 w-5 shrink-0 text-primary md:h-6 md:w-6" aria-hidden="true" />
      {text}
    </li>
  );

  return (
    <div className="border-b-2 border-accent-dark bg-accent text-neutral-950">
      <div className="container-page flex h-11 items-center font-display text-[15px] font-extrabold uppercase tracking-wide md:h-12 md:text-lg">
        {/* Desktop: everything fits on one line, separated by thin dividers */}
        <ul className="hidden w-full items-center justify-center divide-x-2 divide-neutral-950/15 md:flex">
          {promotions.map((promo) => item(promo, promo.text, false, 'px-8 first:pl-0 last:pr-0'))}
        </ul>
        {/* Mobile: marquee, duplicated once for a seamless loop */}
        <div
          className="w-full overflow-hidden md:hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          style={{ '--marquee-duration': '18s' } as CSSProperties}
        >
          <ul className="animate-marquee flex w-max items-center gap-10 pr-10">
            {promotions.map((promo) => item(promo, promo.text))}
            {promotions.map((promo) => item(promo, `${promo.text}-dup`, true))}
          </ul>
        </div>
      </div>
    </div>
  );
}
