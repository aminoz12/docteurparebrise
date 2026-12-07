import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Clock,
  KeyRound,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Truck,
  Wallet,
} from '@/components/ui/app-icons';
import {
  ZONES_PATH,
  cityFaq,
  cityGraph,
  cityIntro,
  cityMetaDescription,
  cityPath,
  departementOf,
  deptPath,
  directionsUrl,
  epciPeers,
  formatKm,
  formatNumber,
  getCommune,
  hasCityPage,
  inDept,
  mainPostalCode,
  pageCommunes,
  parisArrondissement,
  roadPhrase,
  tierOf,
  towards,
  type Commune,
} from '@/lib/local-seo';
import { pageMetadata } from '@/lib/seo';
import { services, servicePath } from '@/lib/services';
import { openingHoursSummary, siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { CallLink } from '@/components/analytics/call-link';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { SectionHeader } from '@/components/ui/section-header';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { JsonLd } from '@/components/seo/json-ld';
import { HeroLeadForm } from '@/components/sections/hero-lead-form';
import { SwipeRow } from '@/components/ui/swipe-row';

type Props = { params: Promise<{ ville: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pageCommunes.map((c) => ({ ville: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville } = await params;
  const c = getCommune(ville);
  if (!c || !hasCityPage(c)) return {};
  return pageMetadata({
    title: `Pare-brise à ${c.name} (${mainPostalCode(c)})`,
    description: cityMetaDescription(c),
    path: cityPath(c.slug),
    keywords: [
      `pare-brise ${c.name}`,
      `remplacement pare-brise ${c.name}`,
      `réparation impact pare-brise ${c.name}`,
      `vitrage auto ${c.name}`,
    ],
  });
}

/** The four yellow fact cells, from the town's own numbers. */
function factsFor(c: Commune) {
  const tier = tierOf(c);
  const drive = c.drive;
  const roads = roadPhrase(drive);
  const trip =
    tier === 'workshop'
      ? {
          value: 'Sur place',
          title: 'notre atelier',
          text: `${siteConfig.addressLine1}, ${siteConfig.addressLine2}.`,
        }
      : drive
        ? {
            value: `${drive.minutes} min`,
            title: "jusqu'à l'atelier",
            text: `${formatNumber(drive.km, 1)} km par la route${roads ? ` ${roads}` : ''}, hors trafic.`,
          }
        : {
            value: formatKm(c.distanceKm),
            title: "de l'atelier",
            text: `À vol d'oiseau, ${towards(c.direction ?? 'nord')} de notre atelier d'${siteConfig.city}.`,
          };
  const distance = formatKm(drive?.km ?? c.distanceKm);
  return [
    trip,
    {
      value: '0 €',
      title: 'de déplacement',
      text:
        tier === 'workshop' || tier === 'near'
          ? `Chez vous ou au travail à ${c.name}, sans supplément.`
          : `Même à ${distance} de l'atelier, nous venons à ${c.name} sans supplément.`,
    },
    {
      value: '0 €',
      title: 'à avancer',
      text: 'Assurance bris de glace réglée en direct, franchise offerte*, garantie 2 ans.',
    },
  ];
}

export default async function CityPage({ params }: Props) {
  const { ville } = await params;
  const c = getCommune(ville);
  if (!c || !hasCityPage(c)) notFound();

  const dept = departementOf(c);
  const tier = tierOf(c);
  const faq = cityFaq(c);
  const facts = factsFor(c);
  const roads = roadPhrase(c.drive);
  const peers = epciPeers(c);
  const peerSlugs = new Set(peers.map((p) => p.slug));
  const neighbours = c.neighbours
    .map((slug) => getCommune(slug))
    .filter((n): n is Commune => Boolean(n) && !peerSlugs.has(n!.slug));
  const arrondissement = parisArrondissement(c);

  return (
    <>
      <JsonLd data={cityGraph(c, faq)} />

      <div className="border-b border-neutral-100 bg-white">
        <div className="container-page py-3">
          <Breadcrumbs
            className="!mb-0"
            items={[
              { name: "Zones d'intervention", path: ZONES_PATH },
              { name: dept.name, path: deptPath(dept.slug) },
              { name: c.name, path: cityPath(c.slug) },
            ]}
          />
        </div>
      </div>

      {/* Dark band, like the home hero: local headline + callback card */}
      <section className="bg-neutral-950 text-white">
        <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-14">
          <div>
            <p className="inline-block rounded-md bg-accent px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-neutral-900 sm:text-sm">
              {arrondissement ? `Paris · ${arrondissement}` : `${c.name} · ${dept.name}`}
            </p>
            <h1 className="mt-5 text-balance font-display text-[2.6rem] font-extrabold uppercase leading-[0.98] sm:text-5xl lg:text-6xl">
              Pare-brise à <span className="text-accent">{c.name}</span>
            </h1>
            <p id="ville-intro" className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {cityIntro(c)}
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-medium">Déplacement offert</span>
              </li>
              <li className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-medium">Franchise offerte</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-medium">Garantie 2 ans</span>
              </li>
            </ul>
          </div>
          <HeroLeadForm />
        </div>
      </section>

      {/* Key facts, same construction as the yellow "Comment ça marche" cards */}
      <section className="section-y bg-white">
        <div className="container-page">
          <SectionHeader
            eyebrow={c.name}
            title={
              <>
                Votre pare-brise à {c.name}, <span className="text-primary">sans rien avancer</span>
              </>
            }
          />
          <SwipeRow
            label="L'essentiel"
            className="md:grid md:grid-cols-3 md:gap-px md:overflow-hidden md:rounded-3xl md:border md:border-accent-dark/40 md:bg-accent-dark/40"
          >
            {facts.map((fact) => (
              <li
                key={fact.title}
                className="bg-accent p-6 md:p-8 max-md:rounded-3xl max-md:border max-md:border-accent-dark/40"
              >
                <span className="font-display text-4xl font-extrabold leading-none text-primary">
                  {fact.value}
                </span>
                <h2 className="card-title mt-3">{fact.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-800">{fact.text}</p>
              </li>
            ))}
          </SwipeRow>
          <p className="mt-4 text-xs text-neutral-500">
            * Dans le cadre de votre garantie bris de glace, selon les conditions de votre contrat.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-y bg-neutral-50">
        <div className="container-page">
          <SectionHeader eyebrow="Services" title={`Nos services à ${c.name}`} />
          <SwipeRow
            label={`Nos services à ${c.name}`}
            className="md:grid md:grid-cols-2 md:gap-px md:overflow-hidden md:rounded-3xl md:border md:border-neutral-200 md:bg-neutral-200 lg:grid-cols-5"
          >
            {services.map((service) => {
              const duration = service.facts.find((fact) => fact.label === 'Durée');
              return (
                <li
                  key={service.slug}
                  className="flex bg-white max-md:overflow-hidden max-md:rounded-3xl max-md:border max-md:border-neutral-200"
                >
                  <Link
                    href={servicePath(service.slug)}
                    className="group flex w-full flex-col p-6 hover:bg-neutral-50"
                  >
                    <h3 className="card-title">{service.name}</h3>
                    {duration && (
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-600">
                        <Clock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {duration.value}
                      </p>
                    )}
                    <ArrowRight
                      className="mt-auto h-5 w-5 text-neutral-400 transition group-hover:translate-x-1 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
            <li className="flex bg-white max-md:overflow-hidden max-md:rounded-3xl max-md:border max-md:border-neutral-200">
              <Link href="/services#cles" className="group flex w-full flex-col p-6 hover:bg-neutral-50">
                <h3 className="card-title">Reproduction de clés</h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-600">
                  <KeyRound className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  Clés et télécommandes
                </p>
                <ArrowRight
                  className="mt-auto h-5 w-5 text-neutral-400 transition group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          </SwipeRow>
        </div>
      </section>

      {/* Workshop + directions from the town */}
      <section className="section-y bg-white">
        <div className="container-page grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-start lg:gap-14">
          <div>
            <SectionHeader
              align="left"
              className="!mb-6"
              eyebrow="Atelier"
              title={tier === 'workshop' ? `Notre atelier à ${c.name}` : `Venir à l'atelier depuis ${c.name}`}
            />
            <p className="lead">
              {tier === 'workshop'
                ? `Retrouvez-nous au ${siteConfig.addressLine1}. Vous préférez ne pas vous déplacer ? Nous venons chez vous.`
                : c.drive
                  ? `Comptez environ ${c.drive.minutes} minutes hors trafic${roads ? `, ${roads}` : ''}. Vous préférez ne pas vous déplacer ? Nous venons à ${c.name}, sans supplément.`
                  : `Notre atelier est à ${formatKm(c.distanceKm)} de ${c.name}. Vous préférez ne pas vous déplacer ? Nous venons chez vous, sans supplément.`}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={directionsUrl(c)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass({ variant: 'secondary' })}
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {tier === 'workshop' ? 'Itinéraire' : `Itinéraire depuis ${c.name}`}
              </a>
              <CallLink className={buttonClass({ variant: 'outline' })}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                {siteConfig.phone}
              </CallLink>
            </div>
          </div>

          <div className="rounded-3xl border border-accent-dark/40 bg-accent p-6 text-neutral-900 md:p-8">
            <p className="flex items-start gap-3 font-display text-lg font-bold leading-snug">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                {siteConfig.addressLine1}
                <br />
                {siteConfig.addressLine2}
              </span>
            </p>
            <p className="mt-4 border-t border-neutral-900/15 pt-4 text-sm font-semibold">
              Ouvert {openingHoursSummary()}.
            </p>
          </div>
        </div>
      </section>

      {/* Local FAQ */}
      <section className="section-y bg-neutral-50">
        <div className="container-page">
          <SectionHeader eyebrow="FAQ" title={`Questions fréquentes à ${c.name}`} />
          <div className="max-w-4xl">
            <FaqAccordion items={faq} defaultOpenId={faq[0].id} />
          </div>
        </div>
      </section>

      {/* Same intercommunalité, then nearest towns */}
      <section className="section-y bg-white">
        <div className="container-page">
          {peers.length > 0 && c.epci && (
            <div className="mb-12">
              <SectionHeader
                eyebrow="Intercommunalité"
                title={`Également dans ${c.epci.name}`}
              />
              <TownGrid towns={peers} />
            </div>
          )}
          {neighbours.length > 0 && (
            <>
              <SectionHeader
                eyebrow="Zones d'intervention"
                title={`Nous intervenons aussi près de ${c.name}`}
              />
              <TownGrid towns={neighbours} />
            </>
          )}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={deptPath(dept.slug)} className={buttonClass({ variant: 'outline' })}>
              {dept.code === '75' ? 'Tous les arrondissements de Paris' : `Toutes nos villes ${inDept(dept)}`}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={ZONES_PATH} className={buttonClass({ variant: 'ghost' })}>
              Toutes nos zones d&apos;intervention
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Grid of town links (plain text for towns without their own page). */
function TownGrid({ towns }: { towns: Commune[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
      {towns.map((n) => {
        const content = (
          <>
            <span className="font-display text-lg font-bold text-neutral-900 group-hover:text-primary">
              {n.name}
            </span>
            <span className="mt-0.5 block text-xs text-neutral-500">
              {n.postalCodes[0]} ·{' '}
              {n.drive ? `${n.drive.minutes} min de l'atelier` : `${formatKm(n.distanceKm)} de l'atelier`}
            </span>
          </>
        );
        return (
          <li key={n.slug} className="bg-white">
            {hasCityPage(n) ? (
              <Link href={cityPath(n.slug)} className="group block p-5 hover:bg-neutral-50">
                {content}
              </Link>
            ) : (
              <div className="p-5">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
