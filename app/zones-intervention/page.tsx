import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from '@/components/ui/app-icons';
import {
  LOCAL_RADIUS_KM,
  ZONES_PATH,
  cityPath,
  communes,
  departements,
  deptPath,
  formatKm,
  pageCommunes,
} from '@/lib/local-seo';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { PageHeader } from '@/components/ui/page-header';
import { SectionHeader } from '@/components/ui/section-header';
import { WebPageJsonLd } from '@/components/seo/json-ld';

const title = `Zones d'intervention : pare-brise à domicile dans un rayon de ${LOCAL_RADIUS_KM} km`;
const description = `Docteur Pare-Brise intervient à domicile dans ${communes.length} communes autour d'${siteConfig.city} : Paris, Hauts-de-Seine, Val-d'Oise, Yvelines, Seine-Saint-Denis, Val-de-Marne, Essonne, Seine-et-Marne et Oise.`;

export const metadata: Metadata = pageMetadata({
  title: "Zones d'intervention",
  description,
  path: ZONES_PATH,
  keywords: ['pare-brise à domicile Île-de-France', 'remplacement pare-brise à domicile'],
});

/** Biggest towns first: the ones people search for most. */
const mainTowns = [...pageCommunes].sort((a, b) => b.population - a.population).slice(0, 40);

export default function ZonesPage() {
  return (
    <>
      <WebPageJsonLd
        path={ZONES_PATH}
        title={title}
        description={description}
        type="CollectionPage"
        crumbs={[{ name: "Zones d'intervention", path: ZONES_PATH }]}
      />

      <section className="section-y">
        <div className="container-page">
          <Breadcrumbs items={[{ name: "Zones d'intervention", path: ZONES_PATH }]} />
          <PageHeader
            eyebrow="Zones d'intervention"
            title={
              <>
                Pare-brise à domicile dans un rayon de{' '}
                <span className="text-primary">{LOCAL_RADIUS_KM} km</span>
              </>
            }
            lead={`Depuis notre atelier d'${siteConfig.city}, nos techniciens se déplacent sans frais dans ${communes.length} communes d'Île-de-France et du sud de l'Oise. Choisissez votre département ou votre ville.`}
          />

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-accent-dark/40 bg-accent-dark/40 sm:grid-cols-2 lg:grid-cols-3">
            {departements.map((d) => (
              <li key={d.code} className="bg-accent">
                <Link href={deptPath(d.slug)} className="group block h-full p-6 md:p-8">
                  <span className="font-display text-4xl font-extrabold leading-none text-primary">
                    {d.code}
                  </span>
                  <h2 className="card-title mt-3 group-hover:underline">{d.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-800">
                    {d.communes.length} {d.code === '75' ? 'arrondissements' : 'communes'} · à partir
                    de {formatKm(d.communes[0].distanceKm)} de l&apos;atelier
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-neutral-900">
                    Voir les villes
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-neutral-50">
        <div className="container-page">
          <SectionHeader
            eyebrow="Villes"
            title="Principales villes desservies"
            lead="Remplacement et réparation de pare-brise à domicile, avec prise en charge de votre assurance."
          />
          <ul className="grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {mainTowns.map((c) => (
              <li key={c.slug} className="bg-white">
                <Link href={cityPath(c.slug)} className="group block p-5 hover:bg-neutral-50">
                  <span className="font-display text-lg font-bold text-neutral-900 group-hover:text-primary">
                    Pare-brise {c.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-neutral-500">
                    {c.postalCodes[0]} · {formatKm(c.distanceKm)} de l&apos;atelier
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
