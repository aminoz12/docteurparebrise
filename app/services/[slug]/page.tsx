import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock3,
  Droplets,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Wallet,
  Wrench,
  type AppIcon,
} from '@/components/ui/app-icons';
import {
  getService,
  repairVsReplace,
  servicePath,
  services,
  type ServiceIcon,
} from '@/lib/services';
import { bookingHref } from '@/lib/booking';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { CallLink } from '@/components/analytics/call-link';
import { WhatsAppLink } from '@/components/analytics/whatsapp-link';
import { PageHeader } from '@/components/ui/page-header';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { WhatsAppIcon } from '@/components/ui/icons';
import { ServiceJsonLd } from '@/components/seo/json-ld';
import { ServiceAreas } from '@/components/sections/service-areas';

type Props = { params: Promise<{ slug: string }> };

const icons: Record<ServiceIcon, AppIcon> = {
  wrench: Wrench,
  droplets: Droplets,
  sun: SunMedium,
  sparkles: Sparkles,
};

const factIcons: Record<string, AppIcon> = {
  Durée: Clock3,
  'Prise en charge': Wallet,
  Tarif: Wallet,
  Conformité: ShieldCheck,
  Garantie: ShieldCheck,
  Lieu: MapPin,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: servicePath(service.slug),
    keywords: service.keywords,
  });
}

const h2Class = 'font-display text-2xl font-bold leading-snug text-neutral-900 md:text-3xl';

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = icons[service.icon];
  const bookingLink = bookingHref(service.bookingService);
  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <ServiceJsonLd service={service} />

      <section className="section-y">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { name: 'Services', path: '/services' },
              { name: service.name, path: servicePath(service.slug) },
            ]}
          />

          <PageHeader eyebrow={service.eyebrow} title={service.title} lead={service.lead} />

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="space-y-6">
              {/* Direct answer: the passage engines quote. Keep it first and self-contained. */}
              <div
                id="resume"
                className="rounded-3xl border border-accent bg-accent-light p-6 md:p-8"
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  En résumé
                </p>
                <p className="mt-3 text-base leading-relaxed text-neutral-800 md:text-lg">
                  {service.summary}
                </p>
              </div>

              <dl className="grid gap-3 sm:grid-cols-2">
                {service.facts.map((fact) => {
                  const FactIcon = factIcons[fact.label] ?? CheckCircle2;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-neutral-900">
                        <FactIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-neutral-500">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold text-neutral-900">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={bookingLink} className={buttonClass()}>
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
                <CallLink className={buttonClass({ variant: 'outline' })}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.phone}
                </CallLink>
              </div>
            </div>

            <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-neutral-200 shadow-card lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <figcaption className="sr-only">{service.imageAlt}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-y section-muted border-t border-neutral-100">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,320px)] lg:gap-16">
            <article className="max-w-3xl space-y-12">
              {service.sections.map((section) => (
                <section key={section.title} className="space-y-4">
                  <h2 className={h2Class}>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="leading-relaxed text-neutral-700">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-neutral-700">
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {service.showComparison && (
                <section className="space-y-4">
                  <h2 className={h2Class}>Réparation ou remplacement : le comparatif</h2>
                  <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-soft">
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <caption className="sr-only">
                        Comparaison entre la réparation d&apos;impact et le remplacement de
                        pare-brise
                      </caption>
                      <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
                        <tr>
                          {repairVsReplace.columns.map((column) => (
                            <th key={column} scope="col" className="px-4 py-3 font-bold">
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200">
                        {repairVsReplace.rows.map(([criterion, repair, replace]) => (
                          <tr key={criterion}>
                            <th scope="row" className="px-4 py-3 font-semibold text-neutral-900">
                              {criterion}
                            </th>
                            <td className="px-4 py-3 text-neutral-700">{repair}</td>
                            <td className="px-4 py-3 text-neutral-700">{replace}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              <section className="space-y-6">
                <h2 className={h2Class}>Comment se déroule l&apos;intervention ?</h2>
                <ol className="space-y-4">
                  {service.steps.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-display text-base font-extrabold text-neutral-900">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-neutral-900">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="space-y-6">
                <h2 className={h2Class}>Questions fréquentes : {service.name.toLowerCase()}</h2>
                <FaqAccordion items={service.faq} defaultOpenId={service.faq[0]?.id ?? null} />
                <p className="text-sm text-neutral-600">
                  D&apos;autres questions ? Consultez notre{' '}
                  <Link href="/faq" className="font-semibold text-primary">
                    FAQ complète
                  </Link>{' '}
                  ou appelez-nous au{' '}
                  <CallLink className="font-semibold text-primary">{siteConfig.phone}</CallLink>.
                </p>
              </section>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl bg-neutral-950 p-6 text-white shadow-card">
                <p className="text-xs font-bold uppercase tracking-wider text-accent">
                  Rendez-vous rapide
                </p>
                <h2 className="mt-2 font-display text-xl font-bold">
                  {service.name} à {siteConfig.city} ou à domicile
                </h2>
                <p className="mt-2 text-sm text-white/75">
                  Stock permanent : intervention souvent le jour même. Réponse immédiate par
                  téléphone ou WhatsApp.
                </p>
                <div className="mt-5 flex flex-col gap-3">
                  <Link href={bookingLink} className={buttonClass({ className: 'w-full' })}>
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Réserver un créneau
                  </Link>
                  <CallLink className={buttonClass({ variant: 'onDark', className: 'w-full' })}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.phone}
                  </CallLink>
                  <WhatsAppLink
                    placement="service"
                    className={buttonClass({ variant: 'onDark', className: 'w-full' })}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp
                  </WhatsAppLink>
                </div>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft">
                  <h2 className="card-title text-base">Services associés</h2>
                  <ul className="mt-4 space-y-3">
                    {related.map((item) => {
                      const RelatedIcon = icons[item.icon];
                      return (
                        <li key={item.slug}>
                          <Link
                            href={servicePath(item.slug)}
                            className="group flex items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 transition hover:border-primary/40"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-neutral-900">
                              <RelatedIcon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="flex-1 text-sm font-semibold text-neutral-900">
                              {item.name}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-1 group-hover:text-primary"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          <ServiceAreas className="mt-12" />
        </div>
      </section>
    </>
  );
}
