import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Phone } from '@/components/ui/app-icons';
import { faqItems, groupedFaq } from '@/lib/faq';
import { siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { pageMetadata } from '@/lib/seo';
import { services, servicePath } from '@/lib/services';
import { FaqJsonLd } from '@/components/seo/json-ld';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { PageHeader } from '@/components/ui/page-header';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { CallLink } from '@/components/analytics/call-link';

const title = 'FAQ pare-brise : assurance, franchise, garantie, délais';
const description =
  'Toutes les réponses sur le remplacement et la réparation de pare-brise à Argenteuil : prise en charge assurance, franchise offerte, calibrage ADAS, garantie 2 ans, intervention à domicile, réglementation.';

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/faq',
  keywords: ['FAQ pare-brise', 'franchise bris de glace', 'pare-brise fissuré contrôle technique'],
});

export default function FAQPage() {
  const groups = groupedFaq();

  return (
    <section className="section-y section-muted">
      <FaqJsonLd items={faqItems} path="/faq" title="FAQ" description={description} />
      <div className="container-page">
        <Breadcrumbs items={[{ name: 'FAQ', path: '/faq' }]} />
        <PageHeader
          eyebrow="FAQ"
          title={
            <>
              Questions <span className="text-primary">fréquentes</span>
            </>
          }
          lead="Les réponses aux questions les plus courantes sur nos prestations, la prise en charge par votre assurance, les délais et la réglementation. Chaque réponse est rédigée par notre équipe d'Argenteuil."
        />

        <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,300px)] lg:gap-16">
          <div className="max-w-3xl space-y-12">
            {groups.map((group) => (
              <section key={group.id} id={group.id} aria-labelledby={`faq-group-${group.id}`}>
                <h2
                  id={`faq-group-${group.id}`}
                  className="font-display text-2xl font-bold text-neutral-900 md:text-3xl"
                >
                  {group.title}
                </h2>
                <div className="mt-5">
                  <FaqAccordion
                    items={group.items}
                    defaultOpenId={group.id === groups[0]?.id ? group.items[0]?.id : null}
                  />
                </div>
              </section>
            ))}

            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft md:p-8">
              <h2 className="card-title">Une autre question ?</h2>
              <p className="mt-2 text-neutral-600">
                Appelez-nous au{' '}
                <CallLink className="font-bold text-primary">{siteConfig.phone}</CallLink>, nous
                vous répondons immédiatement.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link href="/rendez-vous" className={buttonClass()}>
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
                <CallLink className={buttonClass({ variant: 'outline' })}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Nous appeler
                </CallLink>
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <nav
              aria-label="Thèmes de la FAQ"
              className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft"
            >
              <h2 className="card-title text-base">Thèmes</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {groups.map((group) => (
                  <li key={group.id}>
                    <a href={`#${group.id}`} className="font-semibold text-neutral-700 hover:text-primary">
                      {group.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft">
              <h2 className="card-title text-base">En détail, par service</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={servicePath(service.slug)}
                      className="font-semibold text-neutral-700 hover:text-primary"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
