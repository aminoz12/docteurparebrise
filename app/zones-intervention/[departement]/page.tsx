import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from '@/components/ui/app-icons';
import {
  LOCAL_RADIUS_KM,
  ZONES_PATH,
  cityPath,
  departements,
  deptPath,
  deptWithArticle,
  formatKm,
  getDepartement,
  hasCityPage,
  hasTownPages,
} from '@/lib/local-seo';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { PageHeader } from '@/components/ui/page-header';
import { WebPageJsonLd } from '@/components/seo/json-ld';

type Props = { params: Promise<{ departement: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return departements.map((d) => ({ departement: d.slug }));
}

const inDept = (d: { code: string; name: string }) =>
  d.code === '75' ? 'à Paris' : `dans ${deptWithArticle(d)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { departement } = await params;
  const d = getDepartement(departement);
  if (!d) return {};
  const metadata = pageMetadata({
    title: `Pare-brise ${d.name} (${d.code}) : remplacement à domicile`,
    description: `Remplacement et réparation de pare-brise à domicile ${inDept(d)} : ${d.communes.length} ${d.code === '75' ? 'arrondissements' : 'communes'} desservis depuis notre atelier d'${siteConfig.city}. Franchise offerte, rien à avancer, garantie 2 ans.`,
    path: deptPath(d.slug),
    keywords: [`pare-brise ${d.name}`, `remplacement pare-brise ${d.code}`],
  });
  return hasTownPages(d) ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function DepartementPage({ params }: Props) {
  const { departement } = await params;
  const d = getDepartement(departement);
  if (!d) notFound();

  const path = deptPath(d.slug);
  const unit = d.code === '75' ? 'arrondissements' : 'communes';
  const towns = [...d.communes].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  const description = `Remplacement et réparation de pare-brise à domicile ${inDept(d)}.`;

  return (
    <>
      <WebPageJsonLd
        path={path}
        title={`Pare-brise ${d.name}`}
        description={description}
        type="CollectionPage"
        crumbs={[
          { name: "Zones d'intervention", path: ZONES_PATH },
          { name: d.name, path },
        ]}
      />

      <section className="section-y">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { name: "Zones d'intervention", path: ZONES_PATH },
              { name: d.name, path },
            ]}
          />
          <PageHeader
            eyebrow={`${d.name} (${d.code})`}
            title={
              <>
                Pare-brise <span className="text-primary">{d.name}</span>
              </>
            }
            lead={`Nous intervenons à domicile ou sur votre lieu de travail dans ${d.communes.length} ${unit} ${inDept(d)}, à moins de ${LOCAL_RADIUS_KM} km de notre atelier d'${siteConfig.city}. Sans frais de déplacement, avec prise en charge de votre assurance bris de glace.`}
          />

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {towns.map((c) => {
              const content = (
                <>
                  <span className="font-display text-lg font-bold text-neutral-900 group-hover:text-primary">
                    {c.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-neutral-500">
                    {c.postalCodes.join(', ')} · {formatKm(c.distanceKm)} de l&apos;atelier
                  </span>
                </>
              );
              return (
                <li key={c.slug} className="bg-white">
                  {hasCityPage(c) ? (
                    <Link href={cityPath(c.slug)} className="group block p-4 hover:bg-neutral-50">
                      {content}
                    </Link>
                  ) : (
                    <div className="p-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/rendez-vous" className={buttonClass()}>
              Prendre rendez-vous
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={ZONES_PATH} className={buttonClass({ variant: 'outline' })}>
              Toutes nos zones d&apos;intervention
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
