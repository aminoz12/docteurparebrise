import { Gift, Tag, Ticket, Users, type AppIcon } from '@/components/ui/app-icons';

export type Offer = {
  icon: AppIcon;
  value: string;
  title: string;
  description: string;
};

/** The headline offer: the big "200 €" panel on desktop, the first card of the deck on phones. */
export const headlineOffer: Offer = {
  icon: Gift,
  value: '200 €',
  title: "Jusqu'à 200 € remboursés",
  description: "Selon votre contrat, recevez jusqu'à 200 € après le remplacement de votre pare-brise.",
};

export const smallOffers: Offer[] = [
  {
    icon: Tag,
    value: '0 €',
    title: 'Franchise offerte',
    description: 'Votre franchise bris de glace est prise en charge à 100 %.',
  },
  {
    icon: Ticket,
    value: '50 €',
    title: 'Bon de 50 € offert',
    description: "Pour chaque pare-brise remplacé, recevez un bon d'achat de 50 €.",
  },
  {
    icon: Users,
    value: '50 €',
    title: 'Parrainage : 50 €',
    description: 'Parrainez un ami : 50 € en espèces ou par virement dès son intervention.',
  },
];
