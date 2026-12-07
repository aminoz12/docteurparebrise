import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Droplets,
  KeyRound,
  Phone,
  Sparkles,
  SunMedium,
  Wrench,
  type AppIcon,
} from '@/components/ui/app-icons';
import { cn } from '@/lib/utils';
import { buttonClass } from '@/lib/button-styles';
import { pageMetadata } from '@/lib/seo';
import { services, servicePath, type ServiceIcon } from '@/lib/services';
import { CallLink } from '@/components/analytics/call-link';
import { PageHeader } from '@/components/ui/page-header';
import { SwipeRow } from '@/components/ui/swipe-row';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { WebPageJsonLd } from '@/components/seo/json-ld';

const title = 'Services : pare-brise, vitres teintées, phares à Argenteuil';
const description =
  'Remplacement de pare-brise, réparation d’impact, vitres teintées, rénovation de phares et reproduction de clés à Argenteuil (95). Prise en charge assurance, garantie 2 ans.';

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/services',
  keywords: ['services vitrage auto', 'pare-brise Argenteuil', 'vitrage automobile 95'],
});

const icons: Record<ServiceIcon, AppIcon> = {
  wrench: Wrench,
  droplets: Droplets,
  sun: SunMedium,
  sparkles: Sparkles,
};

/** Key duplication: available, booked by phone or through the booking form. */
const keysService = {
  id: 'cles',
  title: 'Reproduction de clés',
  description:
    'Un double de clé ou une télécommande à remplacer ? Nous reproduisons vos clés et télécommandes de véhicule.',
  details: [
    'Clés simples et télécommandes électroniques',
    'Synchronisation et programmation sécurisées',
    'Conseils sur la sécurisation de votre véhicule',
  ],
  image: '/cle.png',
  bookingService: 'Reproduction de clés',
};

export default function ServicesPage() {
  return (
    <section className="section-y">
      <WebPageJsonLd
        path="/services"
        title={title}
        description={description}
        type="CollectionPage"
        crumbs={[{ name: 'Services', path: '/services' }]}
      />
      <div className="container-page">
        <Breadcrumbs items={[{ name: 'Services', path: '/services' }]} />
        <PageHeader
          eyebrow="Services"
          title={
            <>
              Des <span className="text-primary">prestations</span> orientées sécurité et{' '}
              <span className="mark-accent">confort</span>
            </>
          }
          lead="Nous intervenons sur tous les vitrages automobiles à Argenteuil et à domicile en Île-de-France, avec des procédures rigoureuses, pour une visibilité parfaite et une conformité totale à la réglementation. Chaque prestation est garantie 2 ans."
        />

        <SwipeRow as="div" label="Nos prestations" className="md:grid md:grid-cols-2 md:gap-6">
          {services.map((service) => {
            const Icon = icons[service.icon];
            const href = servicePath(service.slug);
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-soft transition hover:shadow-card"
              >
                <Link href={href} className="relative block aspect-[16/9] bg-neutral-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 86vw, 50vw"
                    className="object-cover"
                  />
                  <span
                    className={cn(
                      'absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm',
                      service.badgeStyle === 'primary'
                        ? 'bg-primary text-white'
                        : 'bg-accent text-neutral-900',
                    )}
                  >
                    {service.badge}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-neutral-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="card-title">
                      <Link href={href} className="hover:text-primary">
                        {service.title}
                      </Link>
                    </h2>
                  </div>
                  <p className="mt-4 leading-relaxed text-neutral-600">{service.lead}</p>
                  <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                    {service.facts.slice(0, 4).map((fact) => (
                      <div key={fact.label} className="flex items-start gap-2 text-neutral-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>
                          <dt className="inline font-semibold text-neutral-900">{fact.label} : </dt>
                          <dd className="inline">{fact.value}</dd>
                        </span>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
                    <Link href={href} className={buttonClass()}>
                      En savoir plus
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/rendez-vous?service=${encodeURIComponent(service.bookingService)}`}
                      className={buttonClass({ variant: 'outline' })}
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      Prendre rendez-vous
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}

          <article
            id={keysService.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-soft"
          >
            <div className="relative aspect-[16/9] bg-neutral-100">
              <Image
                src={keysService.image}
                alt={keysService.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-neutral-900 shadow-sm">
                Nouveau
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-neutral-900">
                  <KeyRound className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="card-title">{keysService.title}</h2>
              </div>
              <p className="mt-4 leading-relaxed text-neutral-600">{keysService.description}</p>
              <ul className="mt-4 space-y-2">
                {keysService.details.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm text-neutral-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
                <Link
                  href={`/rendez-vous?service=${encodeURIComponent(keysService.bookingService)}`}
                  className={buttonClass()}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Prendre rendez-vous
                </Link>
                <CallLink className={buttonClass({ variant: 'outline' })}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Nous appeler
                </CallLink>
              </div>
            </div>
          </article>
        </SwipeRow>
      </div>
    </section>
  );
}
