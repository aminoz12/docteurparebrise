import Link from 'next/link';
import { ArrowRight, Phone } from '@/components/ui/app-icons';
import { faqItems, type FaqItem } from '@/lib/faq';
import { siteConfig, whatsappUrl } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { cn } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/section-header';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { CallLink } from '@/components/analytics/call-link';
import { WhatsAppIcon } from '@/components/ui/icons';

/**
 * The five questions shown on the home page: what people ask just before
 * calling. Durée, garantie and prix are already said elsewhere on the page and
 * stay on /faq. Picked by id so reordering lib/faq.ts doesn't change them.
 */
const HOME_QUESTION_IDS = ['franchise', 'assurance', 'impact', 'fissure-rouler', 'domicile'];

const homeQuestions = HOME_QUESTION_IDS.map((id) => faqItems.find((item) => item.id === id)).filter(
  (item): item is FaqItem => Boolean(item),
);

/** Black "Une autre question ?" card: call or WhatsApp straight away. */
function AskCard({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-3xl bg-neutral-950 p-6 text-white md:p-7', className)}>
      <p className="font-display text-2xl font-bold uppercase leading-tight">
        Une autre <span className="text-accent">question ?</span>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-white/75">
        Un conseiller vous répond directement, par téléphone ou sur WhatsApp.
      </p>
      <div className="mt-5 flex flex-col gap-3">
        <CallLink className={buttonClass({ className: 'w-full' })}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          {siteConfig.phone}
        </CallLink>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ variant: 'onDark', className: 'w-full' })}
        >
          <WhatsAppIcon className="h-4 w-4" />
          Écrire sur WhatsApp
        </a>
      </div>
    </div>
  );
}

/**
 * Home FAQ. Desktop: title and the black "Une autre question ?" card on the
 * left (sticky), questions on the right. Phones and tablets: title, the
 * questions, then the card, so visitors reach the answers without scrolling
 * past two big buttons first.
 */
export function FaqSection() {
  return (
    <section className="section-y bg-neutral-50">
      <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow="FAQ"
            title="Questions fréquentes"
            lead="Franchise, assurance, réparation ou remplacement : les réponses aux questions qu'on nous pose le plus."
            className="max-lg:!mb-0"
          />
          <AskCard className="hidden lg:block" />
        </div>

        <div>
          <FaqAccordion items={homeQuestions} />
          <Link
            href="/faq"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-neutral-900 hover:text-primary"
          >
            Voir toutes les questions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <AskCard className="mt-8 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
